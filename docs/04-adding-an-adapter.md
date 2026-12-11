# 4. Adding an adapter

> **In one minute.** The user plugs the board in, joins it to Wi-Fi, and presses **one** button in the panel. We drive
> whatever Home Assistant still needs (ESPHome's setup, then ours), the user names the board, and a short wizard picks the
> AC brand. At every step the screen is worked out from facts about the board, never from a counter in the dialog, so
> reloading the page or opening a second tab shows the same step.

[← Data flow](03-data-flow.md)

## The journey

```mermaid
flowchart LR
    A["1. Connect<br/>power, Wi-Fi"] --> B["2. Add<br/>one button"] --> C["3. Name<br/>and room"] --> D["4. AC brand<br/>setup wizard"] --> E["Managed"]
```

| Step | What the user does | What happens underneath |
| :-: | :--- | :--- |
| 1. Connect | Plugs the board into the AC and joins it to their Wi-Fi through its setup hotspot (`<name> Setup`) | The board advertises itself on mDNS ([chapter 2](02-architecture.md#what-talks-to-what)) |
| 2. Add | Presses **Set up adapter** (or **Add adapter** if ESPHome already has it) | Adoption, below |
| 3. Name | Types a name and optionally picks an area | Stored as the ESPHome device's `name_by_user` and area |
| 4. AC brand | Chooses the AC brand in the setup wizard | Brand switch over the air if needed, then `complete_setup` |

If nothing shows up after 90 seconds the dialog offers a checklist (same Wi-Fi network, mDNS allowed between VLANs, board
powered). The steps live in `frontend/src/features/devices/addAdapter/`.

## Step 2: adoption

A board goes through **two** Home Assistant config flows: ESPHome's and ours. The panel lists a board at either stage
(`CandidateStage`) and one press drives whatever is missing (`core/adoption.py`), using the same public `config_entries.flow`
calls Home Assistant's own UI makes:

| `CandidateStage` | Button | Meaning |
| :--- | :--- | :--- |
| `esphome_pending` | **Set up adapter** | Announced on the network, ESPHome has not been set up for it yet |
| `ready` | **Add adapter** | ESPHome already has it; only our entry is missing |

1. **ESPHome flow pending.** Confirm it, but only a plain confirmation. A step that asks for anything (an encryption key, a
   password) is **never answered here**: the outcome is `needs_input` and the panel sends the user to Home Assistant. No
   secret ever passes through this integration.
2. **Wait for the ESPHome device** to appear in the device registry (bounded to 30 s).
3. **Our flow.** Finish the one that already exists (our discovery watcher starts it as soon as ESPHome has the board), or
   start one. Starting a second flow for the same board would abort as `already_in_progress` and leave the user's card
   waiting in Settings, which is what a naive "start a flow" used to do.

| `AdoptOutcome` | Shown as |
| :--- | :--- |
| `added` | Nothing: the card simply leaves the list and appears as a device |
| `waiting` | "Home Assistant is still connecting to it. It will move on by itself." |
| `needs_input` | A warning with a button into Home Assistant's own setup screen (the usual cause is an encryption key; see [chapter 6](06-security.md)) |
| `not_found` | "This adapter is no longer in the list." |
| `failed` | An error with the same way out |

**Renaming** sets `name_by_user` on the adapter's Home Assistant device (`fleet/rename_node`, *Rename* in the card menu). The
thermostat card, the device page and the panel follow it, ESPHome never overwrites it, and **entity ids are not changed**, so
automations keep working. A blank name returns to the default (the ESPHome name plus the MAC tail, `core/display_name.py`).
We never rename ESPHome's own device or entry.

The name and area chosen in step 3 are applied once the device exists (`WantedAreas` holds the wish until then). A board the
user has chosen to *ignore* in Home Assistant is un-ignored when they add it here.

## Step 4: the setup wizard

The board keeps **one durable, advisory bit**, `setup_state`: `virgin` or `configured`. It never blocks the HVAC driver or
anything else on the board; it only tells us whether to show the wizard. A board leaves the factory as `virgin` with the
Mitsubishi image, and a DIY board that never meets this integration simply stays `virgin`, which changes nothing for it.

The engine is `core/node_setup.py` (`SetupPhase`: `IDLE`, `COMPLETING`, `RESETTING`, `FAILED`):

* **The wizard appears whenever the board states `virgin`**, decided on every `device_boot` and never from brand, recipe or bus
  verdict. A virgin board on a non-Mitsubishi unit normally reports `cable_disconnected`: expected, not a fault.
* **Pick the brand.** If it differs from the running image, the integration installs that brand's firmware
  ([chapter 5](05-firmware-updates.md)) and waits for the new image to be **committed**.
* **`complete_setup` is called only after the commit** (`flash_stability_sealed`). Calling it earlier and then rolling back
  would leave a `configured` board running the old brand. When the brand stays, the wizard calls it when it finishes.
* The board acknowledges with `setup_state_changed` (`source=complete`, `changed`, `persisted`). That event is an
  acknowledgement; **`device_boot.setup_state` stays the truth**. On `persisted=false` the wizard offers a retry.
* Reopened mid-install or during probation, the dialog resumes where the board is instead of offering the choice again
  (`frontend/src/features/setup/model.ts`).

The AC answering is a separate question from setup: the integration's verdict (`ac_response`) only exists after a firmware
install or switch, so "unknown" is normal when the brand was kept and is no reason to warn.

## Starting over

Two reset actions are available from the device menu. Both need an explicit confirmation in the UI (the board also requires
the literal word `FACTORY_RESET` in the call, which guards against accidents but is not a security measure).

| UI action | Service call | Effect |
| :--- | :--- | :--- |
| **Run setup again** | `factory_reset`, scope `setup` | Erases the saved recipe and the setup bit. Wi-Fi is kept, the unit stays online, the wizard starts again. |
| **Factory reset** | `factory_reset`, scope `full` | Also erases Wi-Fi and restarts: the unit is **offline** until someone joins its setup hotspot again, which needs physical proximity. |

* Neither changes the installed brand, the firmware, the identity or the firmware history.
* **Factory reset is disabled while a new image is on probation**; the board refuses it then, silently, so the button is off.
* Never erase the whole flash from a script: it wipes the factory identity. Resets go through the panel.

## When a board is removed

Delete the ESPHome device and our entry follows within seconds ([chapter 2](02-architecture.md#how-a-board-leaves)). Adding it
again later starts at step 2. If Home Assistant then asks for an encryption key, see
[the key-prompt question](06-security.md#deleted-an-adapter-and-home-assistant-asks-for-its-encryption-key).

---

**Next:** [5. Firmware updates](05-firmware-updates.md)  ·  [Map of all documents](README.md)
