# LinkerLabs OpenHVAC — Developer Toolchain

This folder contains the official cross-platform developer and bench testing automation tools for `ha-linkerlabs`.

---

## 1. Central Configuration (`scripts/dev_config.py`)

All network addresses and target MACs are consolidated in [`dev_config.py`](file:///d:/SideHustle/Sw/LinkerLabs/OpenHVAC/ha-linkerlabs/scripts/dev_config.py).

### Core Parameters:
* **`REMOTE_SSH_SERVER`**: `homeserver@192.168.3.14` (Target Ubuntu test server).
* **`REMOTE_HA_CONFIG_PATH`**: `/home/homeserver/homeassistant/config`.
* **`BENCH_DEVICE_MAC`**: `a0:a3:b3:97:4b:30` (Physical Rev 1.0 bench board).

### Optional Local Overrides:
To override defaults without modifying tracked files, create `scripts/dev_config.local.json`:
```json
{
  "REMOTE_SSH_SERVER": "homeserver@192.168.3.14",
  "BENCH_DEVICE_MAC": "a0:a3:b3:97:4b:30"
}
```

---

## 2. Tools Overview

| Script | Purpose | Example Command |
| :--- | :--- | :--- |
| **[`deploy.py`](file:///d:/SideHustle/Sw/LinkerLabs/OpenHVAC/ha-linkerlabs/scripts/deploy.py)** | Deploys `custom_components/linkerlabs` to remote Ubuntu test rig via SCP, restarts HA container, and tails logs. | `python scripts/deploy.py` |
| **[`unpair_ha_device.py`](file:///d:/SideHustle/Sw/LinkerLabs/OpenHVAC/ha-linkerlabs/scripts/unpair_ha_device.py)** | Unpairs OpenHVAC and target MAC from remote HA registry (`.storage`), creates automatic safety backups, and restarts HA for clean mDNS testing. | `python scripts/unpair_ha_device.py` |
| **`ha_nginx_body_limit.sh`** | Raises nginx's request-body limit to 4m for the `ha.homeserver.lan` block only (manual OTA uploads are just over the 1 MiB default). Backs up, runs `nginx -t`, restores on failure, `reload` not `restart`. | `ssh -t homeserver@192.168.3.14 'sudo bash ~/ha_nginx_body_limit.sh'` |
| **`sync_contract.py`** | Copies the firmware's `contract/ha_contract.json` into `tests/fixtures/` and lists what changed (`--check` only reports). Run it first whenever the firmware contract changes. | `python scripts/sync_contract.py` |
| **[`reset_local_rig.py`](file:///d:/SideHustle/Sw/LinkerLabs/OpenHVAC/ha-linkerlabs/scripts/reset_local_rig.py)** | Wipes local Docker test rig (`ha-dev`) `.storage` caches and restarts container in 3 seconds. | `python scripts/reset_local_rig.py` |

---

## 3. Recommended Clean mDNS Test Cycle

1. **Unpair device from Home Assistant:**
   ```bash
   python scripts/unpair_ha_device.py
   ```
2. **Restart the board to trigger fresh mDNS packets:** "Restart adapter" in the panel, `button.restart_controller` in Home Assistant, or cycle power.
3. **Open Home Assistant** (`http://192.168.3.14:8123`) $\rightarrow$ **Settings** $\rightarrow$ **Devices & Services** $\rightarrow$ Observe the discovery popup!
