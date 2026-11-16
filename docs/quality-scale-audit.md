# Home Assistant Platinum Quality Scale & Maintenance Debt Audit

This document tracks identified architectural debt, Home Assistant Core Quality Scale items, and maintenance risks for `ha-openhvac`. Items are categorized by their architectural impact so they can be tackled sequentially.

---

## Executive Summary & Risk Classification

| # | Item | Origin / Context | 2-Step Flow Impact | Priority / Complexity | Status |
|---|---|---|---|---|---|
| **1** | [Device Attachment & Reconciliation](#1-device-attachment--reconciliation-architecture) | **Deliberate companion design** to prevent duplicate device cards | **HIGH RISK if altered carelessly** | High / Sensitive | ⏳ Pending Discussion |
| **2** | [Coordinator `__getattr__` / `__setattr__` Proxying](#2-coordinator-dynamic-attribute-proxying) | Convenience glue between Coordinator and Node | **Zero** (internal refactor) | Medium / Straightforward | ⏳ To Do |
| **3** | [Options Flow Double-Reload Cycle](#3-options-flow-double-reload-cycle) | Unpolished belt-and-suspenders duplicate | **Zero** | Low / Quick fix | ⏳ To Do |
| **4** | [Hardcoded Entity Names vs Translation Keys](#4-hardcoded-entity-names--missing-translation-keys) | Quick prototyping debt | **Zero** | Low / Clean translation | ⏳ To Do |
| **5** | [Issue Registry / Repairs for GitHub Token & Limits](#5-missing-home-assistant-issue-registry-repairs) | Feature gap | **Zero** | Medium / UX polish | ⏳ To Do |
| **6** | [Missing Reconfigure Flow (`async_step_reconfigure`)](#6-missing-reconfigure-flow-async_step_reconfigure) | Feature gap | **Zero** | Medium / New flow | ⏳ To Do |
| **7** | [Non-Localized Service Exceptions](#7-non-localized-service-validation-exceptions) | Unpolished string exceptions | **Zero** | Low / Quick cleanup | ⏳ To Do |
| **8** | [Manifest URL Metadata](#8-manifest-json-repository-url-typo) | Typo in manifest URLs | **Zero** | Trivial / 1-line edit | ⏳ To Do |

---

## 1. Device Attachment & Reconciliation Architecture
* **Files**:
  - `custom_components/linkerlabs/entity.py` (lines 37–43)
  - `custom_components/linkerlabs/core/node.py` (lines 557–576)
  - `custom_components/linkerlabs/core/device_registry.py` (lines 98–145)
* **Current Implementation**:
  ```python
  # entity.py
  parent = async_get_parent_device(coordinator.hass, coordinator.mac)
  if parent:
      self._attr_device_info = None
      self.device_entry = parent  # Internal non-public attribute
  else:
      self._attr_device_info = coordinator.device_info
  ```
* **Why it was built this way**:
  LinkerLabs is a companion integration that attaches to the ESPHome device card. If LinkerLabs is onboarded before ESPHome, Home Assistant's standard device registry does not reliably merge the devices when ESPHome is adopted later, resulting in duplicate device cards in `Settings -> Devices`. Our custom reaper and reconciliation logic guarantees a single unified device card.
* **HA Platinum Recommendation**:
  Entities declare `DeviceInfo(connections={(dr.CONNECTION_NETWORK_MAC, mac)})` so Core automatically links to the existing device.
* **Actionable Plan**:
  1. Add `connections={(dr.CONNECTION_NETWORK_MAC, format_mac_address(self.mac))}` to `DeviceInfo` in `core/node.py`.
  2. Keep `async_reconcile_device_attachment` active as a safety net for cases where LinkerLabs is configured before ESPHome adoption.
  3. Avoid directly setting `self.device_entry = parent` on `OpenHVACEntity`.

---

## 2. Coordinator Dynamic Attribute Proxying
* **File**: `custom_components/linkerlabs/coordinator.py` (lines 184–207)
* **Current Implementation**:
  ```python
  def __setattr__(self, item: str, value: Any) -> None:
      if item in ("hass", "entry", "node", "logger", "_listeners", "data", ...):
          super().__setattr__(item, value)
          return
      node = self.__dict__.get("node")
      if node is not None and hasattr(node, item):
          setattr(node, item, value)
          return
      super().__setattr__(item, value)
  ```
* **Why it exists**:
  Convenience glue created during early development so that callers could treat `coordinator` as an exact proxy for `node`.
* **Maintenance Risk**:
  Hardcoded whitelist of private attributes (`_unsub_refresh`, `_update_interval`, etc.) risks misrouting or breaking when Home Assistant Core adds internal variables to `DataUpdateCoordinator` in future releases.
* **Actionable Plan**:
  1. Remove `__getattr__` and `__setattr__` overrides from `OpenHVACCoordinator`.
  2. Expose explicit, strongly-typed properties on `coordinator` (e.g. `active_slot`, `is_online`, `brand`) or direct callers to `coordinator.node`.

---

## 3. Options Flow Double-Reload Cycle
* **Files**:
  - `custom_components/linkerlabs/options_flow.py` (line 34)
  - `custom_components/linkerlabs/__init__.py` (lines 316–317)
* **Current Implementation**:
  ```python
  # options_flow.py
  class LinkerLabsOptionsFlowHandler(config_entries.OptionsFlowWithReload):
  ```
  ```python
  # __init__.py
  if entry.options:
      entry.async_on_unload(entry.add_update_listener(async_reload_entry))
  ```
* **Why it exists**:
  Uncoordinated duplication: `OptionsFlowWithReload` automatically reloads the entry upon submission, while `entry.add_update_listener` also reloads on options modification.
* **Impact**:
  Every options save causes two sequential integration reloads.
* **Actionable Plan**:
  - Change `LinkerLabsOptionsFlowHandler` to inherit from `config_entries.OptionsFlow` (since `__init__.py` already handles reload via `add_update_listener`).

---

## 4. Hardcoded Entity Names & Missing Translation Keys
* **Files**:
  - `custom_components/linkerlabs/sensor.py` (lines 31–48)
  - `custom_components/linkerlabs/button.py` (lines 35–50)
  - `custom_components/linkerlabs/strings.json`
  - `custom_components/linkerlabs/translations/en.json`
* **Current Implementation**:
  Entity descriptions use hardcoded English strings:
  `name="Active Partition"`, `name="Active Engine"`, `name="Restart Controller"`, `name="Check Firmware Updates"`.
* **Why it exists**:
  Rapid prototyping debt.
* **Actionable Plan**:
  1. Remove hardcoded `name` fields from entity descriptions.
  2. Set `translation_key = "active_partition"`, `translation_key = "firmware_brand"`, `translation_key = "restart"`, `translation_key = "check_updates"`.
  3. Add `"entity"` section to `strings.json` and `translations/en.json`:
     ```json
     "entity": {
       "sensor": {
         "active_partition": { "name": "Active partition" },
         "firmware_brand": { "name": "Active engine" }
       },
       "button": {
         "restart": { "name": "Restart controller" },
         "check_updates": { "name": "Check firmware updates" }
       }
     }
     ```

---

## 5. Missing Home Assistant Issue Registry / Repairs
* **Files**:
  - `custom_components/linkerlabs/net/github/api.py` (lines 118–135)
  - `custom_components/linkerlabs/strings.json`
* **Current Implementation**:
  GitHub rate limits (HTTP 403) or private repository access failures (HTTP 404) are logged strictly via `_LOGGER.warning`.
* **HA Platinum Recommendation**:
  Use `homeassistant.helpers.issue_registry` (`ir.async_create_issue` / `ir.async_delete_issue`) to alert the user in `Settings -> System -> Repairs` with an actionable link to configure their GitHub token.
* **Actionable Plan**:
  1. Register an issue (`github_rate_limited` / `github_auth_failed`) when GitHub API fails with 401/403.
  2. Delete the issue automatically when a subsequent API call succeeds or when the user saves a new token.

---

## 6. Missing Reconfigure Flow (`async_step_reconfigure`)
* **File**: `custom_components/linkerlabs/config_flow.py`
* **Current Implementation**:
  `ConfigFlow` only supports `async_step_zeroconf`, `async_step_dhcp`, `async_step_user`, and `async_step_manual`.
* **The Gap**:
  If a controller moves to a new static IP or subnet, the user cannot click "Reconfigure" in Settings > Integrations.
* **Actionable Plan**:
  Implement `async_step_reconfigure`:
  ```python
  async def async_step_reconfigure(
      self, user_input: dict[str, Any] | None = None
  ) -> FlowResult:
      """Handle reconfiguration of an existing OpenHVAC node."""
      entry = self._get_reconfigure_entry()
      ...
  ```

---

## 7. Non-Localized Service Validation Exceptions
* **File**: `custom_components/linkerlabs/__init__.py` (lines 213–215)
* **Current Implementation**:
  ```python
  if not target_node:
      raise HomeAssistantError("Could not resolve an active LinkerLabs node for flash_firmware")
  ```
* **HA Platinum Recommendation**:
  Raise `ServiceValidationError` with `translation_domain=DOMAIN` and `translation_key="node_not_found"`.
* **Actionable Plan**:
  1. Define `"services"` error translation in `strings.json` and `translations/en.json`.
  2. Replace raw `HomeAssistantError` with `ServiceValidationError`.

---

## 8. manifest.json Repository URL Typo
* **File**: `custom_components/linkerlabs/manifest.json` (lines 13–16)
* **Current Implementation**:
  ```json
  "documentation": "https://github.com/LinkerLabs/ha-linkerlabs",
  "issue_tracker": "https://github.com/LinkerLabs/ha-linkerlabs/issues",
  ```
* **Correction**:
  Change `ha-linkerlabs` to `ha-openhvac`.
