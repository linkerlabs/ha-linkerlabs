# Investigation & Root Cause History: OTA Reboot Freeze & State Latching

**Date**: November 17, 2026  
**System**: LinkerLabs OpenHVAC Home Assistant Integration (`ha-linkerlabs`) & Hardware Controller (`openhvac-firmware`)  
**Target Device**: OpenHVAC Rev 1.0 (`A0:A3:B3:97:4B:30` @ `192.168.3.53`)

---

## 1. Summary of Reported Symptoms

1. **Stuck OTA Progress**: The Fleet Hub management panel showed the progress bar frozen at 100% on:
   - `Awaiting board reboot (0s)... 100%`
   - Top right badge: `Flashing 100%`
   - Active `Cancel OTA` button visible.
2. **Offline & Cached Diagnostics**:
   - Device header: `Living Room • 192.168.3.53 (Offline)`
   - Diagnostics: `Driver: Offline`, `HVAC Bus Cable: Offline`, `3V3 Rail: 0.28 V (Cached)`
   - Active partition: `ota_1`, Target: `ota_0`.
3. **Browser Main Thread Freeze**:
   - The entire Home Assistant browser window appeared completely frozen/unresponsive during and immediately after flashing.

---

## 2. Deep Root Cause Analysis

From analyzing the live logs between `16:01:38` and `16:02:25`, two critical architectural flaws were uncovered:

### Finding A: Unintended Config Entry Reload during Device Reboot (The Orphaned Task Bug)
1. **The Log Evidence**:
   ```text
   2026-11-17 16:02:14.600 INFO [custom_components.linkerlabs.config_flow] mDNS Zeroconf discovery received for 192.168.3.53 (a0:a3:b3:97:4b:30) via _linkerlabs._tcp.local.
   2026-11-17 16:02:14.602 INFO [custom_components.linkerlabs.core.hub] FleetHub: unregistered node openhvac_a0a3b3974b30
   2026-11-17 16:02:14.602 INFO [custom_components.linkerlabs.core.hub] FleetHub: registered node a0:a3:b3:97:4b:30 (01M7JERTD91EMZ5CCS9VQ11X3A)
   ```
2. **The Mechanism**:
   - In `custom_components/linkerlabs/config_flow.py`:
     ```python
     self._abort_if_unique_id_configured(updates=updates_to_apply)
     ```
   - In Home Assistant Core's base `ConfigFlowHandler`, `_abort_if_unique_id_configured` takes `reload_on_update: bool = True` by default.
   - When the physical board rebooted after writing the OTA binary to `ota_0` and broadcasted its mDNS announcement on LAN, Home Assistant Core parsed the mDNS packet and **forcibly unloaded and reloaded the integration config entry**.
   - Furthermore, in `custom_components/linkerlabs/__init__.py`:
     ```python
     if entry.options:
         entry.async_on_unload(entry.add_update_listener(async_reload_entry))
     ```
     `add_update_listener` in Home Assistant Core triggers whenever `entry.data` OR `entry.options` changes. When `node.async_persist_firmware_state` updated `entry.data`, Core called `async_reload_entry` a second time!
3. **The Consequence**:
   - Unloading the entry invoked `node.async_teardown()`, which severed the active presence tracker and marked the old node as `offline`.
   - A **brand new** `OpenHVACNodeController` was instantiated and registered into `FleetHub`.
   - Meanwhile, the background OTA task (`openhvac_flash_a0a3b3974b30`) was still running asynchronously holding the **old (orphaned)** controller reference.
   - The orphaned OTA task dispatched `ota_progress` (`Awaiting board reboot (0s)...`, `in_progress: True`) to the hub.
   - The frontend's Zustand store matched `openhvac_a0a3b3974b30` and latched `ota_in_progress = True` onto the newly instantiated node.
   - When the user clicked "Cancel OTA", the WebSocket command called `resolve_target_node`, which found the *new* controller (whose `ota_in_progress` was already `False`), rendering the cancel button ineffective.

---

### Finding B: Full-Tree React Reconciliation Storm (The Browser Window Freeze)
1. **The Log Evidence**:
   Between `16:01:40` and `16:02:25`, the board's ESPHome Native API connection began streaming sensor states (temperatures, bus frames, fan states) at ~5 to 10 packets per second:
   ```text
   DEBUG [aioesphomeapi.connection] Got message of type ClimateStateResponse (len=21)...
   DEBUG [aioesphomeapi.connection] Got message of type SensorStateResponse (len=10)...
   ```
2. **The Mechanism in `createHassElement.tsx`**:
   ```tsx
   public set hass(hass: HomeAssistant) {
     this._hass = hass;
     this._syncTheme();
     if (onHassChange) {
       onHassChange(hass);
     }
     this._render(); // <-- CATASTROPHIC BOTTLENECK
   }
   ```
   - Whenever Home Assistant Core updates *any* entity in the smart home, it assigns `element.hass = newHass`.
   - `onHassChange(hass)` properly pushed `hass` into Zustand (`useOpenHVACStore.getState().setHass(hass)`).
   - BUT `this._render()` immediately called `this._root.render(...)`, forcing a synchronous, top-level React/Preact tree reconciliation.
3. **The Mechanism in `OpenHVACPanelApp.tsx`**:
   - The root panel component called `useOpenHVACStore()` destructuring `const { hass, fleetNodes, ... } = useOpenHVACStore()`.
   - This subscribed `OpenHVACPanelApp` to every single state change in the store, including `hass`.
   - `useEffect(..., [hass])` also ran DOM mutations on `menuBtn.hass = hass` every 100 ms.
4. **The Consequence**:
   - 10-20 full-tree Shadow DOM re-renders per second starved the browser's JavaScript event loop, making the tab and window appear completely frozen.

---

## 3. Implemented Fixes & Architectural Hardening

### 3.1 Backend Fixes

1. **Suppressed mDNS Config Entry Reloading (`config_flow.py`)**:
   - Explicitly passed `reload_on_update=False` to `self._abort_if_unique_id_configured(updates=updates_to_apply, reload_on_update=False)`.
   - Live IP and firmware updates continue to be routed smoothly via `PresenceSignal.DISCOVERY` without triggering an unload/reload cycle.

2. **Isolated Config Entry Update Listener (`__init__.py`)**:
   - Replaced generic `entry.add_update_listener(async_reload_entry)` with a cached options comparison.
   - Now, reloads strictly occur only when `entry.options` (user configuration) changes. Background writes to `entry.data` (active slot, firmware version, IP) never trigger integration reloads.

3. **Fast-Path Reconnection & Active Node Resolution (`node_ota.py`)**:
   - In the post-reboot polling loop, added immediate break if `self.node.is_online` is true:
     ```python
     if self.node.is_online or await self.node.async_check_reachability(timeout=PROBE_TIMEOUT_EXTENDED):
         reconnected = True
         break
     ```
   - In the final completion block, resolved the active node from `self.node.hub.get_node(self.node.clean_mac)` before dispatching `node_updated` to ensure the hub reflects the authoritative instance.

---

### 3.2 Frontend Fixes

1. **Eliminated Redundant Root Re-Renders (`createHassElement.tsx`)**:
   - When `onHassChange` is provided (Zustand-managed components), `set hass` only calls `onHassChange(hass)` and skips `this._render()`.
   - Initial mount is handled once by `connectedCallback()`. State updates flow reactively through Zustand without top-down DOM re-mounts.

2. **Atomic Zustand Selectors (`OpenHVACPanelApp.tsx`, `FleetFirmwareBanner.tsx`, `ActionModals.tsx`)**:
   - Converted whole-store destructuring into fine-grained atomic selectors:
     ```tsx
     const fleetNodes = useOpenHVACStore((s) => s.fleetNodes);
     const unmanagedCandidates = useOpenHVACStore((s) => s.unmanagedCandidates);
     // ...
     ```
   - Removed `hass` from `OpenHVACPanelApp`'s reactive state and decoupled `ha-menu-button` initialization to mount once.

3. **Multi-Key Node Identifier Matching & Guaranteed Finish Latch (`fleetSlice.ts`)**:
   - Updated `ota_progress`, `action_progress`, and `node_status` handlers to match nodes across `node_id`, `entry_id`, and `clean_mac`.
   - Guaranteed that when `isFinished` (`in_progress === false`, `state === "completed"`, or `state === "failed"`) is received, `ota_in_progress` is strictly set to `false`, immediately unmounting the progress bar and `Cancel OTA` button.

4. **Production Build**:
   - Compiled frontend via `@preact/preset-vite` (`npm run build`).
   - Clean bundle generated at `custom_components/linkerlabs/dist/openhvac-card.js` (237.60 kB, gzip: 55.54 kB).
