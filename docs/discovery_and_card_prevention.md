# Discovery Mechanics & Linked Device Architecture

**Document Version:** 2.0.0  
**Target Component:** `custom_components/openhvac/`  
**Target Repository:** [`linkerlabs/ha-linkerlabs`](https://github.com/LinkerLabs/ha-linkerlabs)  
**Author:** LinkerLabs Systems Architecture  

---

## 1. The Discovery Collision Problem (And How We Solved It)

### The Problem
When an ESP32 board broadcasts over mDNS:
```
openhvac-mitsubishi._esphomelib._tcp.local.
```
If both Home Assistant's built-in `esphome` integration and a custom integration match that broadcast, Home Assistant encounters an ambiguous race condition and pops up a modal asking the user:
> **"What do you want to add?"**  
> `1. OpenHVAC Mitsubishi (LinkerLabs OpenHVAC)`  
> `2. OpenHVAC Mitsubishi (ESPHome)`  

This confused end users, introduced setup race conditions, and broke the single-click onboarding promise.

---

## 2. The Solution: Asymmetric Discovery

We solve the collision at the network layer by enforcing **Asymmetric Discovery**:

1. **Firmware broadcasts standard `_esphomelib._tcp.local.`**:
   * Home Assistant Core's native ESPHome integration detects the device immediately.
   * The user sees **one single prompt**: `Discovered: OpenHVAC Mitsubishi by LinkerLabs`.
   * With 1 click, the user adopts the device. Home Assistant Core automatically provisions the thermostat (`climate`), fan modes, vanes, and diagnostic sensors.

2. **`ha-linkerlabs` omits `zeroconf` from `manifest.json`**:
   * Because LinkerLabs Companion does not declare a Zeroconf listener in `manifest.json`, Home Assistant's discovery engine **never** spawns a second competing discovery card.

3. **Zero-Click Companion Auto-Pairing**:
   * Inside `custom_components/openhvac/__init__.py`, the companion integration listens to Home Assistant's config entries.
   * The moment an ESPHome device matching `openhvac*` is adopted, the LinkerLabs companion automatically configures itself in the background with zero user clicks.

---

## 3. Home Assistant Core 2026 "Linked Devices" Integration

In Home Assistant Core 2026.8+, device identifiers and connections are strictly scoped per config entry. Multiple integrations sharing the same hardware connection are officially linked via the **Linked Devices** UI:

```
┌────────────────────────────────────────────────────────────────────────┐
│  LinkerLabs OpenHVAC (Mitsubishi)                                      │
│  Manufacturer: LinkerLabs      Model: OpenHVAC Rev 1.0 (Mitsubishi)    │
│  Firmware: 1.0.0               MAC: A0:A3:B3:97:4B:30                  │
├────────────────────────────────────────────────────────────────────────┤
│  [ Linked Devices ]                                                    │
│  These devices share hardware with this device and are managed by      │
│  other integrations:                                                   │
│    🏠 OpenHVAC Mitsubishi (ESPHome) ──> (Links directly to Thermostat) │
├────────────────────────────────────────────────────────────────────────┤
│  [ Configuration ]                                                     │
│  🔄 Target Firmware Release: [ v1.0.0                              ▼ ] │
│  ⬆️ Firmware:               [ Up-to-date                           ] │
│  🔘 Check for Firmware Updates                                         │
│  🔄 Restart Controller                                                 │
└────────────────────────────────────────────────────────────────────────┘
```

### Why This Is the Optimal Commercial Model:
* **Separation of Duties:** Daily operational controls (climate) run inside Core ESPHome; appliance lifecycle controls (flashing, release switching) run inside LinkerLabs Companion.
* **Zero Software Maintenance:** LinkerLabs never has to maintain Python climate state machines or sensor polling loops.
* **Full Brand Presence:** The device displays the official LinkerLabs diamond logo, manufacturer branding, and release manager directly on the primary device screen.
