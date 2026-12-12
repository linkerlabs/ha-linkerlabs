# 2. Architecture: how the pieces fit

> **In one minute.** One config entry per adapter plus one *hub* entry that keeps the panel alive. Entities attach to the
> board's existing ESPHome device. A hub object holds one controller per board; each controller owns small state machines
> (presence, telemetry, OTA, actions, recipes) and publishes a single serialized view that the panel renders verbatim.

[← Overview](01-overview.md)

## What talks to what

A board exposes three TCP ports. Home Assistant reaches all of them over the LAN; nothing leaves the house.

| Port | Protocol | Who uses it | What for |
| :-: | :--- | :--- | :--- |
| `6053` | ESPHome Native API (Noise-encrypted once a key is set) | ESPHome integration **and** this integration | Climate and sensors (ESPHome); events, telemetry requests, service calls (us). Several clients can be connected at once. |
| `3232` | ESPHome OTA v2 | this integration only | Pushing a firmware image into the standby slot. |
| `8888` | Diagnostic stream (encrypted on a keyed board) | this integration only | The live log and the bus sniffer behind the panel's Terminal. |

A fourth endpoint exists only for rescue: while the board is in its **setup hotspot** it serves a small web page on port
`80` (Wi-Fi setup, manual image upload, key reset). Home Assistant never uses it.

The board is found by two mDNS records it advertises itself: `_esphomelib._tcp` (ESPHome's) and `_linkerlabs._tcp` (ours,
carrying MAC, model and brand). Details of the wire contract live in the firmware repository; see
[the firmware's Home Assistant interface reference](https://github.com/linkerlabs/openhvac-firmware/blob/main/docs/indepth/ha_interface_reference.md).

## Two kinds of config entry

| Entry | Created by | Holds | Why it exists |
| :--- | :--- | :--- | :--- |
| **Hub** (`entry_kind: hub`) | The user, once, from *Add integration* (never silently) | Nothing per board | Home Assistant loads an integration, and so its sidebar panel, only when an entry exists. The hub keeps the panel available **before** any board is added. |
| **Node** (one per board) | Adoption, from the panel or from the discovery card | MAC, host, brand, the ESPHome entry it was paired with | The board itself. Its unique id is the silicon MAC, never a name or an address. |

Only the hub is offered by *Add integration* and by the `_linkerlabs._tcp` and DHCP matchers, and only while nothing of ours is
set up, so there is **one** card however many boards are on the network.

## From power-on to a managed board

```mermaid
sequenceDiagram
    autonumber
    participant B as Board
    participant E as ESPHome integration
    participant F as Discovery FSM (ours)
    participant P as Panel
    participant N as Node entry (ours)

    B->>E: mDNS _esphomelib._tcp
    B->>F: mDNS _linkerlabs._tcp
    Note over F: ESPHome has not adopted the board yet:<br/>WAITING_ESPHOME, our flow aborts silently,<br/>only ESPHome's card is shown
    P->>E: "Set up adapter" (or the user clicks ESPHome's card)
    E->>B: connect on 6053, key generated and stored by ESPHome
    E-->>F: device registry update
    F->>N: ESPHOME_ADOPTED, FLOW_ACTIVE, integration_discovery flow
    N->>N: attach entities to the ESPHome device, pair with its entry
    N-->>P: node_updated (serialized view)
```

Three rules make this feel like one step to the user:

* **ESPHome goes first.** Our discovery state machine (`core/discovery_fsm.py`: `WAITING_ESPHOME → ESPHOME_ADOPTED →
  FLOW_ACTIVE → CONFIGURED`) deliberately suppresses our own card until ESPHome has the board. The user never gets a
  "what do you want to add?" prompt.
* **Only real boards.** A device is ours only if its ESPHome project name, manufacturer or model says OpenHVAC
  (`core/device_registry.py`). Plugs and sensors on the same network are ignored.
* **The panel can drive both steps.** `core/adoption.py` lists a board at either stage and finishes whatever is missing,
  using the same public flow calls Home Assistant's own UI makes. A step that asks a question, such as an encryption key, is
  never answered by us: the panel sends the user to Home Assistant for it. The user-facing walkthrough is chapter 4.

## One device, one card

LinkerLabs owns **no device**. Its entities are attached to the board's ESPHome device by
`async_reconcile_device_attachment()`, which also removes any standalone device an earlier version created. The result is a
single device page showing the thermostat and our diagnostics together.

* Platforms are `sensor` (active partition, firmware brand, bus status, …) and `button` (restart, check for updates). All
  internal entities are `EntityCategory.DIAGNOSTIC` or `CONFIG`, so the default dashboard does not sprout twenty cards.
* There are **no** `update` or `select` platforms. Updates run only through the panel (or the `linkerlabs.flash_firmware`
  service); stale entities of those kinds are pruned at startup.
* Every unique id is `openhvac_<MAC>_<key>`, so renaming a board or changing its address never orphans an entity.
* A user's own name for the board is the ESPHome device's `name_by_user`; the panel and the thermostat card both follow it.

## How a board leaves

Since we own no device, Home Assistant never asks us when you delete the board: ESPHome owns it. Each node entry therefore
remembers the ESPHome entry it was paired with (`esphome_entry_id`). When that entry is gone, checked five seconds after a
device-registry removal and once at start-up, and no other ESPHome entry carries the board's MAC, our entry is removed
without a second confirmation (`core/orphans.py`). An entry that was never paired, such as a host typed in by hand, is never
removed automatically. The panel's *Remove from LinkerLabs* removes only our entry, never another integration's.

## Inside the integration

```text
custom_components/linkerlabs/
├── __init__.py            setup, hub entry, panel registration, startup reconcile
├── config_flow.py         hub card and discovery confirmation; options_flow.py: links to the panel
├── core/                  the domain (no Home Assistant UI here)
│   ├── hub.py             OpenHVACFleetHub: one controller per board, persistent metadata, fleet probing
│   ├── node.py            OpenHVACNodeController: composes the engines below
│   ├── node_presence.py   PresenceState        node_telemetry.py  TelemetryState (OFF / ECO / REAL)
│   ├── node_ota.py        OtaState             node_actions.py    ActionState
│   ├── node_recipe.py     RecipeState          node_health.py     NodeHealth (resolved in priority order)
│   ├── discovery_fsm.py   onboarding           adoption.py        one-click adoption from the panel
│   ├── orphans.py         board leaves         repairs.py         Home Assistant Repairs issues
│   ├── esphome_key.py     reads the key, never stores it
│   └── node_serializer.py the single view sent to the panel
├── net/                   github (release catalog, ETag cache), ota_client (port 3232), terminal (port 8888), noise_channel
├── websocket/             the panel's API (see below)    http/   manual image upload, diagnostics file download
├── support/               activity, snapshot and redaction behind Collect diagnostics
└── dist/openhvac-panel.js the prebuilt panel (see below)
```

Each controller composes small engines instead of growing one large class. Every engine is a **strict finite state
machine** (`StrEnum` in Python, the same union in TypeScript), so the panel never has to infer a state:

| Engine | States |
| :--- | :--- |
| Presence | `ONLINE`, `UNRESPONSIVE`, `RECONNECTING`, `OFFLINE` |
| Telemetry | `OFF`, `ECO`, `REAL` (faster while the panel is looking at the board) |
| OTA | `IDLE`, `PREFLIGHT`, `DOWNLOADING`, `VERIFYING`, `FLASHING`, `REBOOTING`, `VERIFYING_SLOT`, `AWAITING_AC`, `COMPLETED`, `FAILED` |
| Actions (restart, rollback) | `IDLE`, `RESTARTING`, `ROLLING_BACK`, `REBOOTING`, `VERIFYING`, `COMPLETED`, `FAILED` |
| Recipe | `IDLE`, `APPLYING`, `AWAITING_AC`, `COMPLETED`, `FAILED` |
| Terminal | `DISCONNECTED`, `CONNECTING`, `CONNECTED`, `RECONNECTING`, `ERROR` |
| Health | `KEY_PROBLEM`, `SECURING`, `OFFLINE`, `UPDATING`, `MAINTENANCE`, `VERIFYING`, `IDENTIFYING`, `NOT_CONFIGURED`, `ROLLED_BACK`, `SAFE_RECOVERY`, `FAULT`, `NO_AC_RESPONSE`, `UPDATE_AVAILABLE`, `OK` |

Two isolation rules follow from this. A maintenance action (restart, rollback) must **never** borrow the OTA progress, so a
reboot cannot be counted as a flash. And every process failure goes through one mechanism (`failures.py`: a `FailureCode`
plus a stage) so the panel words each one the same way and never shows raw exception text.

## The panel and its API

The panel is a Preact app compiled to one file, `dist/openhvac-panel.js`, and registered with `panel_custom` at `/openhvac`
(admin only, cache-busted by content hash). It is loaded **only** by that panel, never globally, so it cannot affect other
dashboards. It talks to the backend over Home Assistant's WebSocket with these 34 commands, all under the `linkerlabs/` prefix and admin only:

| Area | Commands |
| :--- | :--- |
| Fleet | `fleet/subscribe`, `fleet/get_devices`, `fleet/refresh`, `fleet/probe_node`, `fleet/focus_node` |
| Adoption and identity | `fleet/adopt_node`, `fleet/remove_node`, `fleet/rename_node`, `fleet/set_node_channel` |
| Firmware | `fleet/flash_node`, `fleet/batch_flash`, `fleet/flash_manual`, `fleet/cancel_flash`, `fleet/rollback_node`, `fleet/get_release_notes`, `fleet/dismiss_rollback_alert` |
| Board actions | `fleet/restart_node`, `fleet/dismiss_failure`, `fleet/get_activity`, `node/get_restarts`, `node/acknowledge_rollback`, `node/save_metadata`, `node/set_verbose_debug`, `node/request_diagnostics` |
| Recipes and setup | `node/apply_recipe`, `node/revert_recipe`, `node/use_default_recipe`, `node/setup_complete`, `node/setup_reset` |
| Support | `support/collect`, `support/watch`, `support/cancel` |
| Terminal | `terminal/subscribe`, `terminal/send` |

A command's schema is checked against the panel's calls by a test (`tests/test_frontend_contract.py`), so the two sides cannot
drift apart silently. Design of the panel itself is in chapter 8.

## Options and services

A node entry's **Configure** dialog (*Settings, Devices & services, LinkerLabs, Configure*) holds the per-board settings; saving
reloads that entry once. The hub entry has none: its Configure page only links to the panel and to the *Add an adapter* walkthrough.

| Option | Default | Meaning |
| :--- | :--- | :--- |
| Release track | `stable` | `stable` or `prerelease`: which releases this board is offered ([chapter 5](05-firmware-updates.md)) |
| Telemetry mode | `responsive` | `responsive` or `eco`: the read rate while someone is looking ([chapter 3](03-data-flow.md#tier-3-on-demand)) |
| Maximum focused boards | 2 | How many boards read at the fast rate at once |
| GitHub repository and token | the firmware repository, none | Where to find releases; a token lifts the rate limit or reaches a private repository |
| Target brand and version | the running ones | What a plain update installs |
| API, OTA and diagnostics ports | 6053, 3232, 8888 | Only change them for a non-standard board |

One service is provided: **`linkerlabs.flash_firmware`** (optional `target_brand` and `target_version`; it defaults to the newest
release of the board's brand on its track), for automations and for tests that bypass the panel. It goes through the same
state machine as the panel's *Update*.

## Where state lives

* **Live state** is in memory per controller and is rebuilt from the board's own reports after a restart.
* **Persistent metadata** is saved by the hub in Home Assistant's `.storage`: the release track, an unread rollback alert,
  the restart history, the last boot the board reported, and your own notes (indoor and outdoor model, location).
* **The encryption key** is not ours: it is in the ESPHome config entry and is read each time it is needed.

---

**Next:** [3. Data flow](03-data-flow.md)  ·  [Map of all documents](README.md)
