# LinkerLabs Integration Architecture & Platform Philosophy

This document outlines the architectural blueprint, design philosophy, and operational principles of the **LinkerLabs** smart device ecosystem and its Home Assistant integration (`ha-linkerlabs`).

---

## 1. Executive Vision & Core Philosophy

LinkerLabs designs commercial-grade IoT hardware (starting with **OpenHVAC Rev 1.0**, ESP32-WROOM-32UE). Our core philosophy rejects monolithic, fragile custom integrations that fight Home Assistant Core.

Instead, we enforce **strict architectural plane separation**:

1. **Zero-Maintenance Control Plane:** Daily HVAC thermostat control, telemetry, and smart home voice bridges belong to upstream Home Assistant Core via standard ESPHome. We write zero custom Python climate boilerplate.
2. **Lean Lifecycle Supervisor Plane:** Low-frequency hardware operations (cross-brand firmware swapping, differential OTA streaming, boot slot verification) belong to the LinkerLabs Supervisor.
3. **Unified Frontend Command Center:** The Lit 3 custom dashboard card provides a single, intuitive interface for incremental updates, protocol switches, rollbacks, and live progress visualization.
4. **Zero-Node Client Toolchain:** End users never compile C++, run local build tools, or need Node.js. Everything is delivered pre-packaged, pre-compiled, and verified.

---

## 2. System Topology & Plane Separation

```
┌────────────────────────────────────────────────────────────────────────┐
│                        PHYSICAL ESP32 HARDWARE                         │
│                                                                        │
│   Port 6053: ESPHome Native API       Port 3232: ESPHome Native OTA v2 │
│   (Thermostat, telemetry, modes)      (Raw in-memory partition writes) │
│                                                                        │
│   Broadcasts: _esphome-api._tcp.local. + _linkerlabs._tcp.local. (mDNS)│
└───────────────────┬────────────────────────────────┬───────────────────┘
                    │ LAN (Port 6053)                │ LAN (Port 3232)
                    ▼                                ▼
┌──────────────────────────────────────┐  ┌──────────────────────────────┐
│        CONTROL PLANE (ESPHome)       │  │ SUPERVISOR PLANE (LinkerLabs)│
│                                      │  │                              │
│ • Maintained upstream by Nabu Casa   │  │ • Single update.* entity     │
│ • Zero custom Python climate code    │  │ • GitHub release orchestrator│
│ • Exposes climate.*, sensors         │  │ • TCP 3232 binary streamer   │
│ • Parent Device slot in HA registry  │  │ • Child Device (via_device)  │
└──────────────────────────────────────┘  └──────────────┬───────────────┘
                                                         │
                                           WebSocket / State Attributes
                                                         │
                                                         ▼
                                          ┌──────────────────────────────┐
                                          │      LIT DASHBOARD CARD      │
                                          │                              │
                                          │ • Shadow DOM style isolation │
                                          │ • Theme-safe HA CSS tokens   │
                                          │ • Incremental updates        │
                                          │ • Cross-brand engine swaps   │
                                          │ • 1-click version rollbacks  │
                                          │ • Real-time 0–100% progress  │
                                          └──────────────────────────────┘
```

### Operational Separation
* **Operational Control Plane (Core ESPHome):** Connects via native encrypted API on TCP port 6053. Exposes the `climate` entity, preset modes, fan speeds, swing settings, and room sensors. Upstream Home Assistant Core updates are absorbed automatically without custom Python maintenance.
* **Supervisor Plane (`ha-linkerlabs`):** Operates on dedicated TCP port 3232. Streams pre-compiled brand binaries directly into flash memory, tracks ping-pong partition boot slots (`ota_0` ↔ `ota_1`), and manages GitHub Releases.

---

## 3. Network Discovery & Device Registry Hierarchy

Following Home Assistant Core's architectural specification (restricting individual devices to single config entries), LinkerLabs establishes a parent-child relationship via explicit metadata links rather than MAC-level entity merging.

### Dual mDNS Advertising
The ESP32 broadcasts two independent zeroconf service types over the local network:
1. `_esphome-api._tcp.local.` on port 6053 (Native ESPHome adoption).
2. `_linkerlabs._tcp.local.` on port 3232 (LinkerLabs Supervisor).

```yaml
# ESPHome firmware mDNS configuration
mdns:
  services:
    - service: "_linkerlabs"
      protocol: "_tcp"
      port: 3232
      txt:
        mac: !lambda 'return get_mac_address_pretty();'
        hw_rev: "1.0"
        model: "openhvac"
        brand: "mitsubishi"
        active_slot: "ota_0"
```

### The Clean Device Registry Hierarchy (`via_device`)
When an OpenHVAC unit boots on the network, Home Assistant displays two intentional discovery cards:
* **ESPHome:** `Living Room AC` *(Thermostat, climate, ambient telemetry)*
* **LinkerLabs Supervisor:** `LinkerLabs OPENHVAC (a0:b7)` *(Lifecycle manager & protocol flasher)*

In `coordinator.py`, the supervisor links itself cleanly as a child device using `via_device`:

```python
info["via_device"] = ("esphome", f"openhvac-{self.clean_mac[-6:].lower()}")
```

This guarantees:
* Zero collision across device names, models, or entities.
* Clean nested UI display ("Linked Devices") on the device settings page.
* Stable discovery behavior regardless of which card the user approves first.

---

## 4. Frontend Architecture: The Unified Command Center

Instead of scattering buttons, selects, and status sensors across Home Assistant's dashboard, all lifecycle operations are consolidated into a dedicated, theme-safe Lit 3 component (`openhvac-card`).

### Capabilities
1. **Incremental Updates:** Upgrading from `v1.0.0` to `v1.0.1` on the active brand is a 1-click action.
2. **Cross-Brand Protocol Swapping:** Switching between Mitsubishi (CN105), Daikin (S21), Panasonic (CNS), Hisense (AEH), and Midea (UART) is handled directly from the dropdown.
3. **1-Click Rollbacks:** Downgrading to previous stable releases is fully supported by simply selecting the desired release from the target version dropdown.
4. **Hardware Visualizer:** Displays live hardware revision (`Rev 1.0`), active partition slot (`ota_0`/`ota_1`), and flash integrity status.
5. **Real-Time Progress:** Shows animated progress bar with pulsating status indicator driven by live chunk streaming events over Home Assistant's WebSocket bus.

### Toolchain & Distribution
* **Build System:** Vite 6 in Library Mode emits a single, dependency-inlined ESM bundle:
  `custom_components/linkerlabs/dist/openhvac-card.js` (35.95 kB).
* **Decoupled Styling:** Styles live in a dedicated `openhvac-card.css` file using 100% Home Assistant standard CSS variables (`--ha-card-background`, `--primary-color`, `--secondary-background-color`, `--divider-color`, etc.).
* **Zero-Node Requirement:** The pre-compiled JavaScript bundle is shipped directly with the HACS integration. End users never touch Node.js or npm.
* **Automatic Registration:** `__init__.py` serves static assets at `/linkerlabs_dist/` and automatically registers the card in Home Assistant's Lovelace resource catalog with cache-busting version query strings (`?v=1.0.0`).

---

## 5. Non-Blocking Streaming Engine (Port 3232)

Flashing is executed using the battle-tested **ESPHome native OTA Protocol v2**:
1. **In-Memory Streaming:** Release binaries are fetched directly into RAM using `async_get_clientsession(hass)` and never written to host storage.
2. **Pre-Flight SHA-256 Gate:** Cryptographic checksums are calculated and verified against `release_manifest.json` before opening the network socket.
3. **Async Socket Pacing:** Chunks (8192 bytes) are streamed asynchronously over TCP port 3232 with chunk-level ACKs.
4. **Anti-Brick & Rollback Safety:** ESPHome's OTA component handles sector erase pacing, image magic byte verification (`0xE9`), and MD5 verification before flipping the boot flag. An interrupted flash simply reboots back into the current active slot.

---

## 6. Official Diagnostics Standard (`diagnostics.py`)

LinkerLabs adheres to Home Assistant Core's Gold-tier integration standards:
* **Native 1-Click JSON Export:** Home Assistant adds a built-in *"Download Diagnostics"* button to the device page.
* **Automatic Privacy Sanitization:** Uses `async_redact_data` to automatically mask IP addresses, passwords, silicon MAC addresses, and unique identifiers with `**REDACTED**`.
* **Zero Dashboard Clutter:** Diagnostic telemetry is kept out of dashboard cards and reserved for structured troubleshooting dumps.

---

## 7. Developer Toolchain & Quick Reference

### Deploying to Test Rig
To build the frontend, purge local bytecode, sync over SCP, and fast-restart Home Assistant in one command:
```bash
python scripts/deploy.py
```

### Running the Test Suite
```bash
pytest tests/
```

### Unpairing Device for Clean Zeroconf Discovery Bench-Testing
```bash
python scripts/unpair_ha_device.py
```
