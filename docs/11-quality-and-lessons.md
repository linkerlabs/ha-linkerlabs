# 11. Quality and lessons

> **In one minute.** A short, honest status of where the integration stands against Home Assistant's quality expectations, the
> mistakes that shaped the design (each one is now a rule somewhere else in this book), and the ideas we have not done.

[← Developing and testing](10-developing-and-testing.md)

## Quality status

Verified against the code on 2026-12-11. The integration does not claim a Home Assistant quality-scale tier; this is the working
list of known debt.

| # | Item | Status |
| :-: | :--- | :--- |
| 1 | **Device attachment.** Entities attach to the ESPHome device by looking it up (`async_get_parent_device`) and reconcile when it appears later. Declaring `DeviceInfo(connections={(MAC)})` would let Core merge the device by itself | Deliberate companion design, kept. Adding `connections` as a second path is an open improvement; the reconcile step stays as the safety net. Changing this is **high risk** for the one-card rule ([chapter 2](02-architecture.md#one-device-one-card)) |
| 2 | Coordinator proxying attributes to the node by `__getattr__`/`__setattr__` | **Done**: removed |
| 3 | Options flow reloading twice | **Done**: `OptionsFlowWithReload` and no update listener |
| 4 | Entity names versus translation keys | **Mostly done**: sensors and buttons use `translation_key`; re-check when adding an entity |
| 5 | A Repairs issue for GitHub token or rate-limit problems | Open (feature gap) |
| 6 | `async_step_reconfigure` to change a node's host | Open (feature gap) |
| 7 | Localized service validation errors | Partly done: `flash_firmware` uses `translation_key`; the WebSocket handlers still raise plain `HomeAssistantError` text |
| 8 | Manifest `documentation` and `issue_tracker` URLs | **Done** |

## Known limitations

Things that are true today and that a user or an engineer can run into. Each says what happens, why, and what we do about it.

### ESPHome keeps an old address after the router hands out new ones

*Found 2026-12-21 after a router restart; mitigated, root cause is in Home Assistant Core.*

* **What happens.** After the router restarts, the boards may get new DHCP addresses. Our own entries learn the new address
  within seconds (our `_linkerlabs._tcp` mDNS and DHCP discovery), but Home Assistant's **ESPHome** entry for the same board can
  keep the old one for many minutes, or indefinitely. The board then shows offline, and its climate and sensors are
  unavailable, although it is on the network and reachable at its new address.
* **Why.** ESPHome only rewrites its host from a discovery when its entry is not connected at that moment (it ignores
  announcements during roaming). After a router restart the announcement can arrive while the old connection still looks alive; it
  is then dropped, and the next discovery event comes late. On the test rig two of three entries healed about nine minutes
  later, the third never did. We have not found why the third stayed stale. One board also advertised stale mDNS TXT records
  (`api_provisioning=zero-psk` after its key was stored); this does not explain it.
* **What we do.** `esphome_request_rediscovery` (`core/esphome_bridge.py`) hands ESPHome the address we know as a DHCP
  discovery, the way Home Assistant's own DHCP watcher does. ESPHome verifies the board with its own key and MAC and rewrites its
  own entry; we never write it. It runs when an address is announced and again, at most once a minute, whenever the board's ESPHome
  device is found unavailable (the retry is what covers the race). On the rig, a stale entry healed six seconds after the request.
* **What is left.** A workaround for a gap in Core, not a cure: remove it once ESPHome heals reliably. An upstream report is
  still to be filed (see [ideas not done](#ideas-we-have-not-done)). Pinning DHCP leases also avoids the problem, but should not
  be required in production. The full router-restart scenario is verified on the rig by hand, not by an automated test.

### ESPHome keeps asking for a key after a factory reset

*Found in upstream reports 2026-12-22; not reproduced here.*

* **What happens.** A board had a key from another Home Assistant. This one finds it and asks for the key. The board is then factory
  reset and needs no key, but the ESPHome card still asks for one.
* **Why.** The open ESPHome discovery flow stays on its key step ([home-assistant/core#188216](https://github.com/home-assistant/core/issues/188216),
  open). See [chapter 6](06-security.md).
* **What to do.** Restart Home Assistant; the report says this clears it. We never answer the key step ourselves.

### "Turn on" does not bring back the last mode

*Found in upstream reports and Home Assistant's code 2026-12-22; not reproduced here.*

* **What happens.** `climate.turn_on`, also from voice, starts the first of heat/cool, heat, cool that the unit offers. A Hisense unit
  therefore starts in heat, also in summer.
* **Why.** It is Home Assistant's default for climates, and the ESPHome integration does not override it
  ([home-assistant/core#192205](https://github.com/home-assistant/core/issues/192205), open). We write no climate code.
* **What to do.** Use `climate.set_hvac_mode` in automations.

### Checked and not affecting us

* **One config entry per device** (Core 2026.8; old fields removed in 2027.8): we use `via_device_id` and none of the deprecated fields.
  A physical board is two devices, ESPHome's and ours, on purpose.
* **Uptime restarting after 49.7 days** looked like a reboot to `is_reboot_detected`. The firmware reports uptime from a 64-bit clock
  from the next release on; `0.1.0-rc.2` and older still show one false reboot.

## Decisions we made on purpose

| Decision | Why |
| :--- | :--- |
| ESPHome owns the key, the entry and the device name; we read, never write | Fighting ESPHome over its own objects is a tug of war we lose (it rewrites the name on every connect). All reads sit behind `core/esphome_bridge.py` |
| No reauth flow of our own | The key prompt belongs to ESPHome ([chapter 6](06-security.md)) |
| The board's brand is not in its name | The brand is a software choice (OTA brand switch); the hardware is the same board |
| Brand **names**, not logos | Logos are trademarks; Midea's terms forbid display without permission and the others are unverified; fetching them at run time would break "100% local". If wanted later: ask each brand, bundle monochrome marks with a "not affiliated" notice, never fetch at run time |
| A failed node start keeps a degraded card **and** raises a Repairs issue (`node_setup_failed`); a real bug fails the entry | The user sees what is wrong; no ghost card |
| Reverting to the previous firmware always asks for confirmation (with an extra warning if the AC brand would change) | A revert changes what controls the AC |
| The companion (hub) entry is never created without the user's confirmation | One card, by consent |
| No code generation from the contract until a missed key has hurt twice | `sync_contract.py` plus tests that say what is left is enough so far |
| Anything that can hold a secret or a name goes through `support/redaction.py` | One policy for every export; a test fails for a new `*TOKEN`, `*PASSWORD` or `*SECRET` config key |
| The event loop is never blocked, also by support code | File, process and metadata reads run in an executor |
| Home Assistant access tokens last 30 minutes and the panel stays open for hours | Anything outside the WebSocket (the manual upload) gets a fresh token from `freshAccessToken`; a subscription that **starts** something is never resubscribed by the library, the panel re-watches instead |
| `hub.py` is left alone until it passes about 700 lines | Not worth a split before then |
| In Safe Recovery the climate entity is not made unavailable by the firmware | We surface it instead: a Repairs issue `hvac_disabled` (error: the AC is not controlled, runs on its own) and the health label *AC not controlled* |

## Lessons that became rules

Each of these was a real failure. The rule it produced lives in the chapter named.

| What happened | The lesson | Where |
| :--- | :--- | :--- |
| **OTA froze at 100% and the browser tab hung.** A board's mDNS announcement after the reboot made Home Assistant reload the config entry. The reload created a *new* controller while the flash task kept reporting through the *old* one, so the panel latched "flashing" onto the new node and "Cancel" did nothing. Separately, every Home Assistant state change re-rendered the whole panel 10 to 20 times a second | Discovery updates must never reload an entry (`reload_on_update=False`); reload only when **options** change. The panel renders only from the store, with atomic selectors, and a `hass` update never re-renders the tree | [2](02-architecture.md), [8](08-the-panel.md#how-a-page-gets-its-data) |
| **A stale `ota` slice** after an OTA reboot showed the old partition and a trial that never ended, so buttons stayed disabled after the seal | A slice (and `device_boot`) **replaces**, it never merges; an omitted key means "not applicable now". A reboot clears boot-bound state | [7](07-identity-and-events.md#1-replace-never-merge) |
| **Track shown wrongly** after reverting to a local build: it displayed a channel name that was really a user setting | Show what the *running image* is (official, local, community); keep the *followed* channel as a separate field | [5](05-firmware-updates.md) |
| **AC verdict "—" after a revert**, because only the install flow ever ran the check | Any firmware change of kind `revert`, `rollback` or `brand_switch` gets the same AC check as an install | [7](07-identity-and-events.md#what-a-user-sees) |
| **A revert onto a half-written slot** left Home Assistant waiting for a reboot that never came and ending in `board_unreachable`, although the board never went offline | A refusal (`slot_swap_refused`) ends the attempt; if the board stays online give up after a short wait with a truthful message, never run a poll on an online board | [5](05-firmware-updates.md#going-back) |
| **The 2 s `bus` poll, the post-connect `static` read and the 40 s "Checking…" row** | Push first. The board states its state in `device_boot` and events; poll only what someone is looking at | [3](03-data-flow.md) |
| **Stubbed tests passed while the rig broke** (a registry callback needed `@callback`) | A layer that stubs Home Assistant cannot find Home Assistant bugs; keep a real-HA layer | [10](10-developing-and-testing.md#the-test-layers) |
| **Recipe checkboxes wrote `false/false` on every save**, which on current firmware also persisted a 9600 8N1 format | Replaced by named recipes that list only what differs; the removed WebSocket commands `node/set_hvac_polarity` and `node/reset_hvac_config` must not come back | [5](05-firmware-updates.md#recipes-model-specific-connection-settings) |
| **A Hisense could not be re-added** and asked for a key it did not have | Report and defer to ESPHome; no workaround in our code | [6](06-security.md#deleted-an-adapter-and-home-assistant-asks-for-its-encryption-key) |
| **A reverse proxy returned 413** for every OTA image | Know your body limits; word the error | [10](10-developing-and-testing.md#finding-a-reverse-proxy-can-reject-ota-uploads) |

## Ideas we have not done

* **Faster availability detection.** ESPHome's defaults detect a lost mains-powered board in 45 to 60 s. Tuning the Native API
  keepalive and keeping Wi-Fi power-save off (`power_save_mode: none`, already set) could bring that to 10 to 15 s without any
  custom protocol. It is a firmware change; nothing is configured for it today.
* **Show ESPHome's pending key prompt on the card** with plain wording (partly done: `key_needed` and `key_prompt` health reasons
  exist; the exact click path from a lost key is still ESPHome's own).
* **Activity trail completeness for restarts.** Record `integration_started` once per Home Assistant start and `board_subscribed`
  each time a board is subscribed, so an HA restart is visible in the trail between events. Not implemented.
* **Presence logging.** A reboot logs two offline and two online entries; find the second source. After a power cut, offline is
  noticed late (API keepalive); decide whether a failed OTA should trigger an immediate reachability probe.
* **The two unwritten scenario test pipelines** ([chapter 10](10-developing-and-testing.md#scenario-tests)).
* **Upstream report** of the stale ESPHome discovery flow on the `encryption_key` step.
* **Upstream report** of ESPHome keeping a stale host after a router restart (see [known limitations](#known-limitations)); remove
  `esphome_request_rediscovery` once Core fixes it.

---

**Back to the start:** [1. Overview](01-overview.md)  ·  [Map of all documents](README.md)
