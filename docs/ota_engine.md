# Dropdown-Driven Firmware OTA Management Engine

**Document Version:** 1.0.0  
**Target Repository:** [`linkerlabs/ha-openhvac`](https://github.com/LinkerLabs/ha-openhvac)  
**Author:** LinkerLabs Engineering  

---

## 1. Overview & Operational Goal

In traditional ESPHome setups, updating device firmware requires end-users to have the ESPHome Dashboard add-on installed and compile C++ code locally from source. On low-power Home Assistant host systems (such as Raspberry Pi 3/4 or Home Assistant Green), compilation is slow and memory-constrained.

**OpenHVAC eliminates this bottleneck** by distributing pre-compiled, factory-tested `.ota.bin` binaries via GitHub Releases. The Home Assistant integration (`ha-openhvac`) provides:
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
* **Hardware Identity Preservation**: The calibrated `factory_cal` partition at `0xf000` remains untouched across updates.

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

## 4. Asynchronous Local Socket Flashing (`ota_client.py`)

`ha-openhvac` implements an asynchronous Python client for the ESPHome OTA Protocol v2 over TCP port `3232`.

### 4.1 Why Local Socket Push (Port 3232) Beats Device HTTP Pull
1. **Air-Gapped / Isolated IoT VLAN Support**: In many secure smart home setups, the HVAC controller is placed on an isolated IoT VLAN without internet access. With socket push, **Home Assistant** downloads the binary from GitHub and pushes it to the board over the LAN. The board never needs external WAN access.
2. **Zero Firmware Bloat**: The ESP32 does not need to run memory-intensive HTTPS client stacks or store SSL root certificates.
3. **Live Progress Feedback**: Home Assistant tracks the exact chunk stream, reporting live 0–100% progress to the user interface.

### 4.2 Protocol Handshake Flow (Port 3232)

```mermaid
sequenceDiagram
    autonumber
    participant HA as ha-openhvac (ota_client.py)
    participant Board as OpenHVAC ESP32 (Port 3232)

    HA->>Board: Connect TCP socket (Port 3232)
    HA->>Board: Send MAGIC_BYTES (0x6C 0x26 0xF7 0x5C 0x45)
    Board-->>HA: RESPONSE_OK (0x00) + OTA_VERSION_2_0 (0x02)
    HA->>Board: Send Feature Flags (Compression, MD5, Extended Proto)
    Board-->>HA: Acknowledge Features (RESPONSE_FEATURE_FLAGS)
    HA->>Board: Send OTA Type (0x00 App) + Image Size (4 bytes big-endian)
    Board->>Board: Erase inactive app partition (ota_0 / ota_1)
    Board-->>HA: RESPONSE_UPDATE_PREPARE_OK (0x01)
    HA->>Board: Send MD5 Checksum (32 bytes hex)
    Board-->>HA: RESPONSE_BIN_MD5_OK (0x01)

    loop Chunk Streaming (4096 bytes / chunk)
        HA->>Board: Send binary data chunk
        Board-->>HA: RESPONSE_CHUNK_OK (0x01)
        HA->>HA: Update progress callback (offset / total_size)
    end

    Board->>Board: Finalize checksum verification & commit partition
    Board-->>HA: RESPONSE_RECEIVE_OK (0x01) + RESPONSE_UPDATE_END_OK (0x00)
    HA->>Board: Send RESPONSE_OK (0x00)
    Board->>Board: Reboot into new partition
```

---

## 5. Verification & Rollback Guarantees

1. **Pre-Flash Verification**: Before connecting to port 3232, the client verifies that `sha256(downloaded_file) == manifest.sha256`.
2. **Device Hardware Guardrail**: Upon boot, `openhvac_core` reads silicon hardware revision from `factory_cal` (`0xf000`). If a binary for an incompatible revision was flashed, a profile mismatch alarm is triggered immediately.
3. **Rollback Availability**: The version dropdown lists historical stable releases, allowing users to downgrade firmware with a single click if needed.
