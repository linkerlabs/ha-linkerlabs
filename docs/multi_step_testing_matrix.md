# Multi-Step Testing Matrix & Temporal Scenario Architecture

> **Document Status**: Active Reference & Testing Roadmap  
> **Target Subsystems**: Device Lifecycle, Reconnection Engine, ESPHome OTA Protocol v2, Fleet Bulkhead, Adaptive Telemetry

---

## 1. Executive Summary & Objectives

Unit testing with static mock objects verifies individual callbacks and isolated functions, but in a distributed asynchronous IoT integration, bugs predominantly manifest **between temporal states**—when network dropouts, state machine transitions, backoff timers, and WebSocket subscriptions collide.

This document defines the architecture and implementation roadmap for **Multi-Step Temporal Scenario Tests** in `ha-linkerlabs`. These tests simulate realistic, end-to-end device journeys without requiring physical ESP32 hardware.

### Testing Principles
1. **Zero Hardware Dependency**: Pure in-memory loopback TCP servers (`127.0.0.1`) and mocked `aiohttp` sessions.
2. **Temporal Dilation**: Async test clocks fast-forward long timeouts (e.g. 60s cooldowns, 30s telemetry cadences) into milliseconds.
3. **Cross-Subsystem Invariant Verification**: Verify that states in one engine (e.g. hardware action rollback) never leak into another (e.g. active OTA progress).
4. **WebSocket Contract Verification**: Validate that every backend step dispatches properly typed payloads matching the frontend schema (`FleetWebSocketEvent`).

---

## 2. Test Architecture & Mocking Strategy

```
                                      ┌─────────────────────────────────────────┐
                                      │              Pytest Runner              │
                                      └────────────────────┬────────────────────┘
                                                           │
                      ┌────────────────────────────────────┼────────────────────────────────────┐
                      ▼                                    ▼                                    ▼
       ┌─────────────────────────────┐      ┌─────────────────────────────┐      ┌─────────────────────────────┐
       │     Loopback TCP Server     │      │     Mock GitHub Client      │      │     Simulated HA Core       │
       │  (ESPHome OTA Port 3232)    │      │ (Manifests, Differential Bin)│     │  (Device/Entity Registries) │
       │  - Handshake v2             │      │  - ETag caching             │      │  - Event loop & states      │
       │  - Block streaming          │      │  - SHA-256 verification     │      │  - Active WebSocket client  │
       │  - Simulated socket sever   │      │  - 404 / 500 error injection │     │  - Fast-forward timers      │
       └─────────────────────────────┘      └─────────────────────────────┘      └─────────────────────────────┘
```

---

## 3. The 4 Multi-Step Scenario Pipelines

### Scenario 1: Device Lifecycle & Reconnection Pipeline
**Target File:** `tests/test_scenario_lifecycle.py`  
**Focus:** Onboarding discovery, entity reconciliation, silent network drops, exponential backoff, and instant reconnect recovery.

```mermaid
flowchart TD
    S1["1. ESPHome Zeroconf Discovery"] --> S2["2. Unmanaged Candidate Listing"]
    S2 --> S3["3. ws_adopt_node RPC Trigger"]
    S3 --> S4["4. Entity Reconcile & Legacy Prune"]
    S4 --> S5["5. Socket Sever & Drop to UNRESPONSIVE"]
    S5 --> S6["6. Backoff (6s -> 10s -> 16s -> 60s)"]
    S6 --> S7["7. Zero-Spam Offline Assertion"]
    S7 --> S8["8. EVENT_STATE_CHANGED Instant Recovery"]
```

* **Step 1 (Zeroconf Ingestion):** Inject an ESPHome device entry matching `linkerlabs.openhvac`.
* **Step 2 (Candidate Detection):** Verify `hub.get_unmanaged_candidates()` includes the node with inferred HVAC brand.
* **Step 3 (Adoption RPC):** Call `ws_adopt_node` and verify companion integration discovery flow initiates.
* **Step 4 (Attachment & Pruning):** Confirm LinkerLabs coordinator and sensors attach to parent device; assert legacy `update`/`select` entities are purged.
* **Step 5 (Socket Disconnect):** Cut connection; assert state transitions from `PresenceState.ONLINE` $\rightarrow$ `UNRESPONSIVE`.
* **Step 6 (Exponential Backoff):** Fast-forward time across intervals (6s, 10s, 16s... up to 60s); assert retry intervals match `OFFLINE_PROBE_COOLDOWN_SEC`.
* **Step 7 (Zero-Spam Verification):** Call probe while disconnected; verify zero ESPHome service calls fire (`probe=True` pre-flight gate).
* **Step 8 (Instant Online Recovery):** Fire `EVENT_STATE_CHANGED` marking device available; assert 60s cooldown is bypassed immediately and state flips to `ONLINE`.

---

### Scenario 2: Differential OTA & Fault-Recovery Pipeline
**Target File:** `tests/test_scenario_ota.py`  
**Focus:** Differential binary fetching, SHA-256 checksum gate, ESPHome OTA v2 streaming over Port 3232, slot validation, mid-flash severing, and rollback alerts.

```mermaid
flowchart TD
    O1["1. Query GitHub Manifest (ETag)"] --> O2["2. Pre-Flight SHA-256 Validation"]
    O2 --> O3["3. Loopback Port 3232 Handshake"]
    O3 --> O4["4. Block Stream (0% -> 50% -> 100%)"]
    O4 --> O5{"Path Decision"}
    O5 -->|Happy Path| O6["5a. Slot Switch (ota_0 -> ota_1) & Complete"]
    O5 -->|Fault Injection| O7["5b. Sever TCP at 42% Mid-Flash"]
    O7 --> O8["6b. OtaState.FAILED & Rollback Alert"]
    O8 --> O9["7b. Action Isolation & Alert Dismissal"]
```

* **Step 1 (Release Resolution):** Query mock GitHub release endpoint; verify HTTP 304 ETag caching and manifest parsing.
* **Step 2 (Checksum Security Gate):** Download binary; intentionally tamper with 1 byte; assert flash aborts immediately with `OtaState.FAILED` before opening a network socket.
* **Step 3 (Port 3232 Handshake):** Spin up loopback async server; verify ESPHome OTA Protocol v2 magic byte handshake.
* **Step 4 (Streaming Progress):** Stream chunks; verify WebSocket dispatches progress events ($0\% \rightarrow 25\% \rightarrow 50\% \rightarrow 100\%$).
* **Step 5a (Happy Path Switch):** Verify partition flip (`ota_0` $\rightarrow$ `ota_1`), `OtaState.COMPLETED`, and `ota_in_progress = False`.
* **Step 5b (Fault Injection - Mid-Flash Sever):** Sever TCP socket mid-stream at 42%:
  * Assert timeout triggers without blocking the async event loop.
  * Assert `OtaState` transitions to `FAILED`.
  * Assert `ActionState` remains unaffected (`IDLE`), strictly enforcing domain isolation.
  * Assert `node.rollback_alert` activates and can be cleared via `ws_dismiss_rollback_alert`.

---

### Scenario 3: Fleet Bulkhead & Batch Concurrency Pipeline
**Target File:** `tests/test_scenario_fleet_batch.py`  
**Focus:** Concurrency throttling, server-side queue drainage, fault isolation across heterogeneous fleet nodes.

```mermaid
flowchart TD
    B1["Fleet of 5 Nodes (3 Healthy, 1 Offline, 1 Mid-Reboot)"] --> B2["Trigger ws_batch_flash"]
    B2 --> B3["Concurrency Bulkhead: Max 2 Active OTA Streams"]
    B3 --> B4["Node 1 & 2 Flash Concurrently"]
    B4 --> B5["Offline Node 3 Skipped Gracefully"]
    B5 --> B6["Node 4 Queued -> Starts as Node 1 Finishes"]
    B6 --> B7["Client Disconnect: Server-Side Execution Continues"]
```

* **Step 1 (Fleet Setup):** Instantiate 5 fleet nodes: Node 1 & 2 (healthy), Node 3 (offline), Node 4 (healthy), Node 5 (in action reboot).
* **Step 2 (Batch Invocation):** Invoke `ws_batch_flash` with `node_ids=[1, 2, 3, 4]`.
* **Step 3 (Concurrency Throttling):** Verify active flashing nodes never exceed 2 simultaneously (`asyncio.Semaphore(2)`).
* **Step 4 (Fault Isolation):** Verify offline Node 3 is rejected cleanly with an error log without stalling the pipeline.
* **Step 5 (Queue Drainage):** As Node 1 finishes, assert Node 4 immediately claims the semaphore.
* **Step 6 (Headless Execution):** Disconnect the WebSocket client connection mid-batch; assert backend tasks complete the entire queue.

---

### Scenario 4: Adaptive Telemetry & Focus Cadence Matrix
**Target File:** `tests/test_scenario_telemetry_focus.py`  
**Focus:** Dynamic cadence throttling, UI focus tracking, LRU eviction, and eliminating WebSocket event stampedes.

```mermaid
flowchart TD
    T1["Initial: 0 Subscribers -> TelemetryState.OFF"] --> T2["Client Subscribes -> TelemetryState.ECO (30s)"]
    T2 --> T3["Drawer Focus Node A -> Node A to REAL (1.0s), B in ECO"]
    T3 --> T4["Focus Node B (limit=1) -> B to REAL, A Evicted to ECO"]
    T4 --> T5["Assert WebSocket node_updated Sent ONLY for A & B"]
    T5 --> T6["Client Disconnects -> TelemetryState.OFF (Zero Polling)"]
```

* **Step 1 (Zero-Subscriber Sleep):** With no active WebSocket clients, verify all node telemetry pollers are in `TelemetryState.OFF` (0 background loops).
* **Step 2 (Passive Subscription):** Client subscribes via `ws_subscribe_fleet`; verify nodes transition to `TelemetryState.ECO` (30s interval).
* **Step 3 (UI Inspector Focus):** Client focuses Node A (`ws_focus_node`); assert Node A switches to `TelemetryState.REAL` (1.0s interval) while Node B remains in `ECO`.
* **Step 4 (LRU Focus Eviction):** Focus Node B with `max_focused_nodes=1`; assert Node B enters `REAL` while Node A is evicted back to `ECO`.
* **Step 5 (Stampede Elimination):** Verify that during the focus change, `node_updated` events are dispatched **only** for Node A and Node B (zero events sent for untouched fleet nodes).
* **Step 6 (Teardown):** Unsubscribe client; assert all nodes cleanly revert to `TelemetryState.OFF`.

---

## 4. Implementation Roadmap

| Priority | Scenario Suite | Target File | Core Invariant Verified |
| :---: | :--- | :--- | :--- |
| **Phase 1** | **Scenario 1: Lifecycle & Reconnection** | `tests/test_scenario_lifecycle.py` | Discovery $\rightarrow$ Adoption $\rightarrow$ Instant Cooldown Bypass |
| **Phase 2** | **Scenario 2: OTA & Fault Recovery** | `tests/test_scenario_ota.py` | Port 3232 Handshake $\rightarrow$ SHA-256 Gate $\rightarrow$ Action/OTA Isolation |
| **Phase 3** | **Scenario 3: Fleet Batch Bulkhead** | `tests/test_scenario_fleet_batch.py` | `asyncio.Semaphore(2)` Throttling & Server-Side Headless Execution |
| **Phase 4** | **Scenario 4: Adaptive Telemetry Matrix** | `tests/test_scenario_telemetry_focus.py` | LRU Focus Eviction & Broadcast Stampede Elimination |
