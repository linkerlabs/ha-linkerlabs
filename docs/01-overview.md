# 1. Overview: what this is and why it is shaped this way

> **In one minute.** An OpenHVAC adapter is a small ESP32 board that talks to the serial port inside an air conditioner and
> runs ESPHome firmware. Home Assistant already knows how to drive an ESPHome device, so **we do not re-implement the
> thermostat**. This repository is the *companion*: it finds the adapters, sets them up, keeps their firmware current and
> tells you when something is wrong. Everything stays on your local network.

## The problem we solve

A mini-split air conditioner has a service port that speaks a vendor-specific serial protocol. The connector name differs by maker
(`CN105`, `S21`, `CN-CNT`, `SmartPort`); electrically it is 5 V UART (Mitsubishi, Daikin, Midea, Panasonic) or RS485 (Hisense,
whose board is planned; see [ports at a glance](https://github.com/LinkerLabs/openhvac/blob/main/docs/compatibility.md#ports-at-a-glance)). The OpenHVAC board plugs into
that port and exposes the AC to Home Assistant as a normal `climate` entity. That part is solved by ESPHome. Four things around it are not, and they are what this repository does:

| Need | Why ESPHome alone does not cover it |
| :--- | :--- |
| **Find and add the board** | A board only needs Wi-Fi credentials and a click, but the user should never see a duplicate card or a wizard that asks twice. |
| **Update the firmware** | A new image must be fetched from GitHub, checked, pushed over the LAN without a USB cable and rolled back by itself if it does not come up healthy. The ESPHome dashboard would compile C++; our users must not. |
| **Know the board is healthy** | Power rail, serial bus errors, Wi-Fi, boot history, "the AC is not answering": things a thermostat card cannot show. |
| **Support it** | When something fails, one place to look and one file to send, without turning on debug logging for all of Home Assistant. |

## The idea: two planes that never touch

```mermaid
flowchart LR
    subgraph board["OpenHVAC board (ESP32 + ESPHome firmware)"]
        api["Native API :6053"]
        ota["OTA :3232"]
        diag["Diagnostic stream :8888"]
    end
    subgraph ha["Home Assistant"]
        esphome["ESPHome integration<br/>(upstream)"]
        subgraph lab["ha-linkerlabs (this repository)"]
            core["Supervisor: discovery, OTA, health"]
            panel["Sidebar panel /openhvac"]
        end
    end
    api <--> esphome
    api <--> core
    ota <--> core
    diag <--> core
    core <--> panel
    esphome -- "climate, sensors" --> user(("You"))
    panel --> user
```

* **Control plane (not ours).** Home Assistant's own ESPHome integration owns the connection that matters every day:
  `climate.*`, vanes, room temperature. It is maintained upstream, so we write **no climate code at all**.
* **Supervisor plane (ours).** Low-frequency lifecycle work: adoption, firmware install and rollback, health, diagnostics.
  It reuses the same board connection and the same encryption key, and shows up as **one card per adapter** in the
  `/openhvac` sidebar panel.

The planes are separated on purpose: a firmware update, a restart or a bug in our code can never take the thermostat down
with it, and an ESPHome change upstream never breaks our code.

## The rules the code is held to

These are not style preferences. Each one exists because breaking it hurt a real user, and each has a chapter that explains
the mechanics.

1. **One device, one card.** Our entities attach to the board's ESPHome device. We never create a second device, and we
   never raise a competing discovery card. ([Architecture](02-architecture.md))
2. **We are the sole authority for firmware updates.** No Home Assistant `update` or `select` entities exist for a board, so
   there is exactly one place to update from, and no generic HA update button can interrupt a flash.
3. **The board is the source of truth.** The panel shows what the board reported or a neutral `—`. It never guesses a
   voltage, a version or a brand. A missing value is information, not something to paper over.
4. **Every long process is a state machine with a contract.** Presence, telemetry, OTA, actions, recipes and health each have
   an enum that is identical in Python and TypeScript. A state without a matching label in the panel is a bug.
5. **Never block the event loop.** All network I/O is `async`; checksums run in an executor.
6. **We never hold a secret.** The ESPHome entry owns the board's encryption key. We read it fresh for each use, never store,
   show or log it, and never answer a step that asks the user for one.
7. **A signature is a label, not a lock.** Hardware authenticity is shown, never enforced: setup, control and updates work
   on community boards too.
8. **No data without a reason to be shown.** Diagnostics keep short records, not payloads; the diagnostics file has
   addresses and secrets removed.

## Who owns what

The project spans three public repositories. This one owns the Home Assistant side; where a chapter depends on the firmware it
links to the firmware's own specification instead of copying it, so there is only one place to correct.

| Repository | Visibility | Owns |
| :--- | :--- | :--- |
| [`openhvac`](https://github.com/linkerlabs/openhvac) | public | Project entry point, hardware, compatibility and flashing |
| **`ha-linkerlabs`** *(this one)* | public | Discovery, adoption, firmware management, health and the sidebar panel |
| [`openhvac-firmware`](https://github.com/linkerlabs/openhvac-firmware) | public | The ESP32 firmware, the wire contract (events, telemetry, identity) and the release images |

## How to read the rest

The chapters follow the life of one adapter, from the moment it is plugged in to the day you support it. The
[map](README.md) has the full list with reading paths; the first steps are:

| | Chapter | Question it answers |
| :-: | :--- | :--- |
| 2 | [Architecture](02-architecture.md) | How do the pieces fit, and how does a board appear and disappear? |
| 3 | [Data flow](03-data-flow.md) | What does the board send, and on which tier? |
| 4 | [Adding an adapter](04-adding-an-adapter.md) | What happens between "plugged in" and "AC set up"? |

---

**Next:** [2. Architecture](02-architecture.md)  ·  [Map of all documents](README.md)
