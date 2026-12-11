# Dropdown-Driven Firmware OTA Management Engine

**Document Version:** 1.0.0  
**Target Repository:** [`linkerlabs/ha-linkerlabs`](https://github.com/LinkerLabs/ha-linkerlabs)  
**Author:** LinkerLabs Engineering  

---

## 1. Overview & Operational Goal

In traditional ESPHome setups, updating device firmware requires end-users to have the ESPHome Dashboard add-on installed and compile C++ code locally from source. On low-power Home Assistant host systems (such as Raspberry Pi 3/4 or Home Assistant Green), compilation is slow and memory-constrained.

**OpenHVAC eliminates this bottleneck** by distributing pre-compiled, factory-tested `.ota.bin` binaries via GitHub Releases. The Home Assistant integration (`ha-linkerlabs`) provides:
1. A **Version Selection Dropdown** (`select.openhvac_firmware_release`) populated with available official releases.
2. An **Update Entity** (`update.openhvac_firmware`) tracking installed vs. selected versions, displaying release notes, and handling execution.
3. A **Direct Socket Flashing Client** that streams the binary over the local network using the ESPHome OTA Protocol v2 (TCP port `3232`).

---

## 2. Release Asset Resolution Pipeline

```mermaid
flowchart TD
    A["GitHub Releases API (/releases)"] -->|Poll with ETag| B["Release Catalog"]
    B --> C["Extract dist/release_manifest.json"]
    C --> D{"Match Device Identity"}
    D -->|Brand: mitsubishi| E["openhvac-mitsubishi-rev1_0-*.ota.bin"]
    D -->|Brand: daikin| F["openhvac-daikin-rev1_0-*.ota.bin"]
    D -->|Brand: midea| G["openhvac-midea-rev1_0-*.ota.bin"]
    E --> H["Validate SHA-256 Checksum"]
    H --> I["Push over LAN to Port 3232"]
```

### 2.1 Manifest Segregation (`release_manifest.json`)
The firmware release engine uploads `dist/release_manifest.json` with every GitHub release. This manifest isolates the differential OTA update binary from the factory flashing images:

```json
{
  "mitsubishi": {
    "brand": "mitsubishi",
    "board": "rev1_0",
    "firmware_version": "1.0.1",
    "home_assistant_ota": {
      "filename": "openhvac-mitsubishi-rev1_0-1.0.1-20261108-0932.ota.bin",
      "size_bytes": 969568,
      "sha256": "dca2b419db3157335133665575026a8d6b70574b4b705b24a4f5e2bb2d7e4c16"
    }
  }
}
```

* **Application OTA Partition**: The `.ota.bin` flashes exclusively to `ota_0` or `ota_1`.
* **Hardware Identity Preservation**: The read-only `factory_data` partition (identity and calibration) remains untouched across updates.

---

## 3. GitHub API Rate-Limit Protection (`github_client.py`)

Unauthenticated GitHub API calls are limited to 60 requests per hour per public IP address. To prevent rate-limit throttling:

1. **HTTP ETag & Conditional Requests**:
   - Every request stores the HTTP `ETag` response header.
   - Subsequent queries send `If-None-Match: <etag>`.
   - If no new releases exist, GitHub returns `304 Not Modified`, which incurs **0 penalty** against the API rate limit.
2. **Periodic Polling Cadence**:
   - Background checks run on a conservative 6-hour schedule.
   - Immediate checks are triggered only when the user presses the "Check for Updates" button.
3. **Local Binary Caching**:
   - Downloaded `.ota.bin` files are cached locally in Home Assistant (`.storage/openhvac_cache/`) and verified with SHA-256 to prevent duplicate network downloads.

---

## 4. Hardened Multi-Transport Flashing Engine (`ota_client.py`)

`ha-linkerlabs` implements a dual-transport flashing architecture combining hardened ESPHome Native Socket OTA (Port `3232`) with Web Server HTTP Upload (Port `80`) fallback.

### 4.1 Production Hardening Controls

To eliminate fragility under high-latency or packet-jitter Wi-Fi conditions:
1. **Pre-Flash Contention Disconnect**: Before opening the OTA streaming socket, `coordinator.py` cleanly disconnects the Native API client (`port 6053`). This prevents LwIP buffer starvation, FreeRTOS task watchdog panics, and flash cache contention on the ESP32 while sectors are being erased.
2. **Socket Hardening (`TCP_NODELAY` + Keepalive)**: Nagle's algorithm is explicitly disabled on the Python stream writer (`TCP_NODELAY`), eliminating delayed ACK latency across chunk transfers.
3. **Multi-Attempt Connection Retry**: The client performs 3 connection attempts with exponential backoff if the board's listen backlog is temporarily full.
4. **Resilient Feature & Auth Negotiation**: Fully supports legacy feature acks (`0x40`), compression offers (`0x46`), and extended feature flags (`0x48`). There is no OTA password: a board that asks for one refuses the unencrypted upload (`auth_failed`). When the adapter's ESPHome entry holds an API key, the whole upload is encrypted with it (Noise) and never falls back to plain (`docs/encryption_handoff.md`).
5. **Differentiated Stage Timeouts**: Handshake (15s), Flash Erase/Prepare (45s), Chunk ACK (15s), and Commit/Verify (30s) are individually gated to prevent premature socket timeouts during long flash sector erases.
6. **Dual-Transport Fallback**: If Port `3232` is firewalled or rejected, `async_flash_binary_resilient()` automatically falls back to an HTTP multipart upload against the ESPHome `web_server` endpoint (`POST /update` on Port `80`).

### 4.2 Protocol Handshake Flow (Port 3232)

```mermaid
sequenceDiagram
    autonumber
    participant HA as ha-linkerlabs (ota_client.py)
    participant Board as OpenHVAC ESP32 (Port 3232)

    Note over HA,Board: Step 0: Disconnect Native API (Port 6053) to eliminate CPU/flash contention
    HA->>Board: Connect TCP socket (Port 3232, TCP_NODELAY)
    HA->>Board: Send MAGIC_BYTES (0x6C 0x26 0xF7 0x5C 0x45)
    Board-->>HA: OTA_RESPONSE_OK (0x00) + OTA_VERSION_2_0 (0x02)
    HA->>Board: Send Feature Flags (0x00 standard)
    Board-->>HA: Acknowledge Features (0x40 HEADER_OK / 0x46 / 0x48 FLAGS)
    Board-->>HA: Auth Status (0x41 AUTH_OK)
    HA->>Board: Send Image Size (4 bytes MSB first)
    Board->>Board: Erase inactive app partition (ota_0 / ota_1)
    Board-->>HA: OTA_RESPONSE_UPDATE_PREPARE_OK (0x42)
    HA->>Board: Send MD5 Checksum (32 bytes hex)
    Board-->>HA: OTA_RESPONSE_BIN_MD5_OK (0x43)

    loop Chunk Streaming (8192 bytes / chunk)
        HA->>Board: Send binary data chunk
        Board-->>HA: OTA_RESPONSE_CHUNK_OK (0x47)
        HA->>HA: Update progress callback (offset / total_size)
    end

    Board->>Board: Finalize checksum verification & commit partition
    Board-->>HA: OTA_RESPONSE_RECEIVE_OK (0x44) + OTA_RESPONSE_UPDATE_END_OK (0x45)
    HA->>Board: Send OTA_RESPONSE_OK (0x00)
    Board->>Board: Safe reboot into new partition
```

---

## 5. Verification & Rollback Guarantees

1. **Pre-Flash Verification**: Before connecting to port 3232, the client verifies that `sha256(downloaded_file) == manifest.sha256`.
2. **Device Hardware Guardrail**: Upon boot, `openhvac_core` reads the silicon hardware revision from its factory identity. If a binary for an incompatible revision was flashed, a profile mismatch alarm is triggered immediately.
3. **Rollback Availability**: The version dropdown lists historical stable releases, allowing users to downgrade firmware with a single click if needed.
