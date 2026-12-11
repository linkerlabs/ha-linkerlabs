# Handoff from the firmware repo: firmware history, previous slot, brand switching

> **SUPERSEDED 2026-11-29 for events.** Contract v2 removed `firmware_changed` (now `device_boot.kind` + `from_*`) and
> `recipe_cleared` (now `recipe_changed source=brand_switch`). The `history` slice stays as an on-demand view. HA's
> implementation: `docs/identity_and_events_handoff.md` ("HA implemented"). The text below is the historical v1 design.

Written 2026-11-27 by the firmware session for the HA integration session (revised for WP-HIST-2: simpler firmware memory, separate `recipe_cleared` event). Firmware is being implemented in parallel;
treat every key below as OPTIONAL (older firmware does not send it) and never fail when it is missing.
The authoritative contract is `openhvac-firmware/contract/ha_contract.json` once the firmware package lands.

## 0. Product rule
OpenHVAC is a universal multi-brand dongle: any OpenHVAC firmware of ANY brand may be installed on ANY board, from HA
(OTA, port 3232) or by the community via manual flashing. The firmware no longer rejects a different brand
(`ota_rejected` reason `brand_mismatch` no longer exists; reasons are `no_descriptor` and `invalid_image`).

## 1. Firmware contract additions

### 1.1 Telemetry subpath `history` (new; request it like `static`/`ota`)
| Key | Presence | Meaning |
|---|---|---|
| `prev_slot` | always | label of the other OTA slot (`ota_0` / `ota_1`) |
| `prev_status` | always | `pending` (not inspected yet, ~30 s after Wi-Fi), `bootable`, `empty`, `invalid`, `condemned` (failed a trial) |
| `prev_brand`, `prev_version`, `prev_commit`, `prev_sha`, `prev_built` (unix), `prev_official` (bool) | only if the other slot holds an OpenHVAC image (also when it is `condemned`: after a rollback it is the image that failed) | what is installed in the other slot; `prev_sha` is the image build SHA (16 lowercase hex chars, the first 8 bytes of the ELF SHA-256) |
| `last_change` | always | kind of firmware change detected at this boot (see 1.3) or `none` |
| `changed_from_brand`, `changed_from_version`, `changed_from_commit`, `changed_from_sha` | when `last_change` is not `none` / `first_install` | the firmware that ran before, read from the other slot (never from a stored record); `changed_from_sha` is its image build SHA, always present with the other `changed_from_*` keys |
| `recipe_cleared` | always (bool) | this boot's image commit (about 30 s after boot) erased a saved recipe of another brand; the same fact as the `recipe_cleared` event (1.2b) |

### 1.2 Event `firmware_changed` (new, on `esphome.openhvac_event`)
Keys: `mac`, `event`, `kind`, `slot`, `from_brand`, `from_version`, `from_commit`, `from_sha` (all four `from_*` absent for
`first_install`, and for `rollback` / `revert` when the other slot holds no OpenHVAC image; `from_sha` is never empty when present).
There is no `recipe_cleared` key here any more (see 1.2b). Sent once per image change (never repeated on later boots), held until
HA's API connection is up, so HA receives it after the reboot. The same data is always in telemetry `history`, so a missed event is
recoverable.

### 1.2b Event `recipe_cleared` (new, on `esphome.openhvac_event`)
Keys: `mac`, `event`, `brand` (the brand that is running now), `reason` (`brand_switch`). Sent when the new firmware has passed its
30 s probation and erased a saved HVAC recipe that belonged to another brand, so it arrives about 30 s after
`firmware_changed kind=brand_switch` and only if a recipe was actually saved. During the trial the new brand runs on its compiled
UART base; a recipe applied from HA during the trial (it carries the new brand's tag) is kept. Latched until HA connects, sent once.

### 1.3 Kinds (first match wins in firmware)
| Kind | Meaning | Suggested logbook text |
|---|---|---|
| `rollback` | new image failed its trial; the device went back. Reported exactly once; later boots report nothing (older firmware repeated it on every boot) | "Firmware {from_version} failed its trial; rolled back to {current}" |
| `revert` | user-requested switch to the other slot (`rollback_boot_slot`) | "Reverted from {from_brand} {from_version} to {current}" |
| `first_install` | first boot after a factory / jig flash | "Firmware {current} installed" |
| `brand_switch` | different AC brand now running | "AC brand changed from {from_brand} to {brand}" |
| `update` / `downgrade` | same brand, higher / lower SemVer | "Updated from {from_version} to {current}" / "Downgraded …" |
| `rebuild` | same version, different commit (dev builds); also same commit but a different build SHA (every desk build is `-dirty`, so the commit alone cannot tell them apart) | "Rebuilt {current} ({from_commit} → {commit})" |

### 1.4 `ota_rejected` change
New key `after_reboot` (bool). The firmware now re-sends the rejection after the reboot (`after_reboot: true`) because the
live one is usually lost. HA should show one notification per rejection (dedupe the pair if both arrive).

## 2. Requested HA changes
1. **Previous firmware + Revert.** On the device page show "Previous firmware: {prev_brand} {prev_version} ({prev_commit}) ·
   {prev_status}". Offer "Revert to previous firmware" (calls the existing `rollback_boot_slot` service) only when
   `prev_status == bootable`; confirmation dialog; if `prev_brand` differs from the running brand, say the AC protocol
   will change.
2. **Brand reconciliation after a switch.** On `firmware_changed` with `kind: brand_switch` (or when telemetry `static.brand`
   differs from the config entry): update `CONF_BRAND`, recompute `available_brands` / target version / update entity,
   clear any pending `target_brand`, and rename the device/entities (`format_openhvac_device_name`) if the name was
   auto-generated. Do not rely on zeroconf rediscovery alone.
3. **Change AC brand UX.** Keep the default update entity pinned to the device's current brand (a plain update never
   switches brand). Make brand switching an explicit, visible action ("Change AC brand", sourced from `channels.json`
   brands) with a confirmation that the saved recipe is reset and the AC protocol changes. The firmware also erases the
   old recipe itself once the new image is committed (`recipe_cleared` event), so HA's own `reset_hvac_config` call before a switch
   stays harmless. Do not apply a recipe to the new brand before the commit unless you mean it: it will be kept.
4. **Logbook.** One entry per `firmware_changed` using the table in 1.3, and one for `recipe_cleared` ("Saved connection recipe of the previous AC brand was reset").
5. **Label fixes found during testing:**
   - "Hardware SKU: —" while telemetry sends `hw_sku: 1` (should show the SKU name, e.g. OH-ESP32-R10).
   - `identity_source` 2 = "Factory data" (normal production), not "Bench Prototype".
   - `identity_status` labels: `signed` / `unsigned` / `unknown_revision`; never "Genuine".
   - `hardware_profile_mismatch` repair text: a newer board revision is a warning — "update the firmware", not a hardware fault.
6. **Cleanup.** Remove any handling or test that expects `ota_rejected` reason `brand_mismatch`.

## 3. Acceptance (with a real board)
- Hisense → Mitsubishi from HA: logbook shows "AC brand changed …", the device entry and name say Mitsubishi without
  re-adding the integration, "Previous firmware: hisense …" with a Revert button.
- Revert: logbook shows the `revert` entry; brand flips back the same way.
- Upload a non-OpenHVAC image: exactly one rejection notification after the device comes back.
- Older firmware without `history`: no errors, the new UI elements are hidden.
