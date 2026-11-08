# Preventing Duplicate Cards & Entity Clutter via Registry Unification

**Document Version:** 1.1.0  
**Target Repository:** [`linkerlabs/ha-openhvac`](https://github.com/LinkerLabs/ha-openhvac)  
**Author:** LinkerLabs Engineering  

---

## 1. The Duplicate Problem & The Lean Solution

In early designs, attempting to completely replace ESPHome led to duplicating climate and telemetry platforms. 

**The Lean Solution**: Let each integration do what it does best:
1. **Core ESPHome**: Connects via port `6053` and exposes the real-time C++ climate and hardware telemetry entities.
2. **LinkerLabs OpenHVAC**: Focuses purely on **Firmware Lifecycle Management** (Dropdown version selector, pre-compiled GitHub Releases, and LAN socket push over port `3232`).

---

## 2. Unifying the Device Registry via Silicon MAC Address

Home Assistant allows multiple integrations to contribute entities to the **exact same physical device**, as long as they reference the physical connection MAC address:

```python
from homeassistant.helpers.device_registry import CONNECTION_NETWORK_MAC, DeviceInfo

_attr_device_info = DeviceInfo(
    connections={(CONNECTION_NETWORK_MAC, coordinator.mac)},
    identifiers={(DOMAIN, coordinator.mac)},
    name=f"OpenHVAC ({coordinator.brand.title()})",
    manufacturer="LinkerLabs",
    model=f"OpenHVAC Rev {coordinator.board_rev} ({coordinator.brand.title()})",
    sw_version=coordinator.installed_version,
)
```

### Result:
- When the user opens the device in Home Assistant, Home Assistant merges entities from both `esphome` and `openhvac` under a single device card.
- There are **never** duplicate cards for thermostat, vanes, or voltage sensors.

---

## 3. Entity Classification Breakdown

| Entity | Providing Integration | Platform | Category | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `climate.openhvac_<brand>` | ESPHome Core | `climate` | Primary | Thermostat modes, setpoint, fan speed |
| `select.vertical_vane` | ESPHome Core | `select` | Primary | Vertical vane airflow control |
| `select.horizontal_vane` | ESPHome Core | `select` | Primary | Horizontal vane airflow control |
| `select.openhvac_target_firmware` | LinkerLabs OpenHVAC | `select` | `CONFIG` | Target firmware version dropdown |
| `update.openhvac_firmware` | LinkerLabs OpenHVAC | `update` | Primary | 1-Click OTA update with 0-100% LAN stream |
| `button.openhvac_check_updates`| LinkerLabs OpenHVAC | `button` | `CONFIG` | Force fetch releases from GitHub |
| `sensor.supply_voltage` | ESPHome Core | `sensor` | `DIAGNOSTIC` | 3.3V rail voltage monitoring |
| `sensor.wifi_signal` | ESPHome Core | `sensor` | `DIAGNOSTIC` | Wi-Fi RSSI |
| `binary_sensor.power_fault` | ESPHome Core | `binary_sensor` | `DIAGNOSTIC` | Power rail fault alert |
| `binary_sensor.profile_mismatch` | ESPHome Core | `binary_sensor` | `DIAGNOSTIC` | PCB profile mismatch alarm |

Because all internal diagnostic sensors are marked `DIAGNOSTIC` in the firmware, Home Assistant's default dashboard omits them from the main view, rendering **only the primary climate thermostat and the update entity**.
