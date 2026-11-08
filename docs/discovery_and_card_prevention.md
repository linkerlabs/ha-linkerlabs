# Preventing Duplicate Cards & Entity Clutter in Home Assistant

**Document Version:** 1.0.0  
**Target Repository:** [`linkerlabs/ha-openhvac`](https://github.com/LinkerLabs/ha-openhvac)  
**Author:** LinkerLabs Engineering  

---

## 1. The Duplicate Problem in ESPHome Ecosystems

Commercial hardware built on ESPHome frequently suffers from three distinct duplication and clutter issues when integrated into Home Assistant:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   DUPLICATE CARD ROOT CAUSE MATRIX                    │
└────────────────────────────────────────────────────────────────────────┘

 1. DISCOVERY COLLISION (Core ESPHome vs Custom Integration)
    Device advertises '_esphomelib._tcp.local.'
    ├──> Core ESPHome Integration discovers device: "Discovered: ESPHome"
    └──> Custom OpenHVAC Integration discovers device: "Discovered: OpenHVAC"
         └── Result: If user accepts both, 2 devices & duplicate entities created!

 2. LOVELACE AUTO-GENERATED DASHBOARD EXPLOSION
    OpenHVAC firmware exposes 28+ diagnostic & telemetry entities.
    HA's default Lovelace dashboard generates individual UI cards for every entity.
    └── Result: Dashboard cluttered with 20+ separate cards instead of 1 sleek HVAC card.

 3. UNIQUE ID INSTABILITY & GHOST RE-DISCOVERY
    If unique IDs are generated using dynamic hostnames or change across updates,
    HA marks the old entity as "Restored (Unavailable)" and spawns an entity with suffix '_2'.
```

---

## 2. Architectural Solution 1: Programmatic Discovery Suppression

To ensure that the user **only** sees the branded **"LinkerLabs OpenHVAC"** discovery card:

### 2.1 Pattern-Matched Zeroconf in `manifest.json`
`ha-openhvac` targets OpenHVAC devices specifically by matching the instance name pattern:

```json
{
  "domain": "openhvac",
  "name": "LinkerLabs OpenHVAC",
  "config_flow": true,
  "zeroconf": [
    {
      "type": "_esphomelib._tcp.local.",
      "name": "openhvac*"
    }
  ]
}
```

### 2.2 Suppressing Generic ESPHome Discovery in `config_flow.py`
When `ha-openhvac` handles a discovery event or initializes a device entry, it programmatically checks Home Assistant's configuration entries and issues an `ignore` flow to the core `esphome` domain for that device's MAC address:

```python
async def _suppress_core_esphome_discovery(hass: HomeAssistant, mac_address: str) -> None:
    """Ensure Home Assistant core ESPHome integration does not prompt duplicate discovery."""
    # Check if there is an active discovery flow or pending notification
    for flow in hass.config_entries.flow.async_progress():
        if flow.get("handler") == "esphome":
            flow_context = flow.get("context", {})
            if flow_context.get("unique_id") == mac_address:
                # Cancel or ignore the competing flow
                await hass.config_entries.flow.async_abort(flow["flow_id"])

    # Register an ignored config entry under the 'esphome' domain
    await hass.config_entries.flow.async_init(
        "esphome",
        context={"source": config_entries.SOURCE_IGNORE},
        data={"unique_id": mac_address},
    )
```

**Result:** The user is **never** presented with a competing generic "ESPHome" card for an OpenHVAC controller.

---

## 3. Architectural Solution 2: Silicon MAC-Pinned Unique IDs

Home Assistant appends `_2` or creates ghost entities when a device reconnects with a different IP address, or when a friendly name change modifies the calculated unique ID.

`ha-openhvac` enforces that every single entity derives its unique ID exclusively from the hardware silicon MAC address burned into eFuse:

$$\text{unique\_id} = \text{"openhvac\_"} + \text{device\_mac} + \text{"\_"} + \text{entity\_key}$$

### Canonical ID Mapping Table

| Entity Platform | Entity Key | Example Unique ID |
| :--- | :--- | :--- |
| `climate` | `climate` | `openhvac_c82e1814a0bc_climate` |
| `select` | `vertical_vane` | `openhvac_c82e1814a0bc_vertical_vane` |
| `select` | `horizontal_vane` | `openhvac_c82e1814a0bc_horizontal_vane` |
| `select` | `target_firmware` | `openhvac_c82e1814a0bc_target_firmware` |
| `update` | `firmware` | `openhvac_c82e1814a0bc_update` |
| `sensor` | `supply_voltage` | `openhvac_c82e1814a0bc_supply_voltage` |
| `sensor` | `wifi_signal` | `openhvac_c82e1814a0bc_wifi_signal` |
| `binary_sensor` | `power_fault` | `openhvac_c82e1814a0bc_power_fault` |
| `binary_sensor` | `profile_mismatch`| `openhvac_c82e1814a0bc_profile_mismatch` |
| `button` | `restart` | `openhvac_c82e1814a0bc_restart` |

Even if the board is renamed in the captive portal, switches IP subnets, or renews via DHCP, the unique ID remains identical and Home Assistant cleanly updates the existing state.

---

## 4. Architectural Solution 3: Strict Entity Categorization

To prevent Home Assistant's default Lovelace dashboard from auto-generating 28 individual sensor cards:

- **Primary Entities (`EntityCategory = None`)**:
  - `climate.openhvac_<mac>`
  - `select.openhvac_<mac>_vertical_vane`
  - `select.openhvac_<mac>_horizontal_vane`
  - `update.openhvac_<mac>_firmware`
- **Configuration Entities (`EntityCategory.CONFIG`)**:
  - `select.openhvac_<mac>_target_firmware` (Version dropdown)
  - `switch.openhvac_<mac>_verbose_debug` (Diagnostic logging toggle)
- **Diagnostic Entities (`EntityCategory.DIAGNOSTIC`)**:
  - All hardware monitoring telemetry (Supply Voltage, Uptime, Wi-Fi RSSI, Boot Count, Brownouts, Framing Errors, Reset Reason, PCB Revision).

Because diagnostic and configuration entities are properly classified, Home Assistant automatically hides them from the primary dashboard overview, keeping the default view focused strictly on climate control.

---

## 5. Architectural Solution 4: Bundled Lovelace Card (`openhvac-card`)

The integration ships with a pre-packaged custom Lovelace card (`openhvac-card.js`) that unifies controls into a single commercial card:

```
┌─────────────────────────────────────────────────────────┐
│  LinkerLabs OpenHVAC — Living Room                      │
│                                                         │
│                     ╭──────────╮                        │
│                     │  21.5°C  │  Cooling               │
│                     ╰──────────╯                        │
│               Target: [ - ]  22.0°C  [ + ]              │
│                                                         │
│  [ Heat ] [ Cool ] [ Dry ] [ Fan ] [ Auto ] [ Off ]     │
│                                                         │
│  Airflow:                                               │
│    Vertical:   [ Auto   ▼ ]   Horizontal: [ Swing  ▼ ]  │
│                                                         │
│  Diagnostics:                                           │
│    Supply Rail: 3.31 V (Nominal)   •   RSSI: -58 dBm    │
│    Bus State: Active / 0 Errors    •   PCB: Rev 1.0     │
│                                                         │
│  Firmware Management:                                   │
│    Installed: v1.0.0                                    │
│    Target Release: [ v1.0.1 (Latest)                 ▼ ]│
│    [ Install Firmware Update (v1.0.1)                  ]│
└─────────────────────────────────────────────────────────┘
```

The card is registered automatically as a Lovelace resource when the integration is installed via HACS.
