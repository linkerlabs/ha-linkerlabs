# What you can do in the panel

After this page you can read your adapter's card, update it, check its health and undo a change.

The screenshots use demo data: names, versions and addresses are made up. No Mitsubishi firmware release exists yet, so
your version numbers will differ. The pictures use the dark theme; the panel follows your Home Assistant theme.

**On this page**

- [The top bar](#the-top-bar)
- [The card](#the-card)
- [Health at a glance](#health-at-a-glance)
- [Updating](#updating)
- [Diagnostics](#diagnostics)
- [Terminal](#terminal)
- [Add another adapter](#add-another-adapter)
- [Firmware, going back and resets](#firmware-going-back-and-resets)

## The top bar

The top bar works on all your adapters at once.

<img src="images/tour-top.png" alt="The panel's top bar on a phone, numbered 1 to 4" width="420">

| | What it is |
| :-: | :--- |
| 1 | How many adapters you have, and what needs you. |
| 2 | **Add adapter**. On a wide screen it shows those words. |
| 3 | **Update all**. Only there when an update is waiting. |
| 4 | **Check for firmware updates** now. |

With more than six adapters, a search box appears under the bar.

## The card

Each adapter has one card.

<img src="images/tour-card.png" alt="An adapter card, numbered 1 to 6" width="420">

| | What it is |
| :-: | :--- |
| 1 | Status dot. A healthy adapter shows only this green dot. |
| 2 | AC brand and room. |
| 3 | Lock: Home Assistant holds this adapter's security key. |
| 4 | Status label. It appears for everything except healthy. |
| 5 | Firmware version. **Early access** marks a pre-release. |
| 6 | Time since the last restart, and Wi-Fi signal. |

The buttons are at the bottom of the card.

<img src="images/tour-card-buttons.png" alt="The buttons at the bottom of a card, numbered 1 to 5" width="420">

| | What it is |
| :-: | :--- |
| 1 | Main action. It changes with the adapter's state. |
| 2 | **Details**: everything about this adapter. |
| 3 | Opens the adapter's device page in Home Assistant, with the thermostat. |
| 4 | Live terminal. |
| 5 | More actions. |

Tapping the upper part of the card also opens the details. On a phone they open inside the card. On a wide screen they
open in a window.

## Health at a glance

Look at the dot and the label to know whether you need to do something.

<img src="images/tour-health-ok.png" alt="A healthy card and a card with an update ready" width="420">

| | What it is |
| :-: | :--- |
| 1 | Working: green dot, no label. Nothing to do. |
| 2 | Update ready. See [Updating](#updating). |

<img src="images/tour-health-problem.png" alt="A card with an unplugged cable and an offline card" width="420">

| | What it is |
| :-: | :--- |
| 3 | A problem, named in the label. Here the AC cable is unplugged. |
| 4 | Offline: Home Assistant cannot reach the adapter. |

If the AC does not answer, the label says so, for example **AC not responding**. Press **Troubleshoot** to see what to check.

The main button on a card tells you what to do next:

| Button | When you see it |
| :--- | :--- |
| **Set up** | The AC brand is not chosen yet |
| **Update to …** | A newer version is waiting |
| **Troubleshoot** | Something is wrong with the AC link, power or the adapter |
| **Got it** | An update failed and the previous version came back |
| **Last seen …** | The adapter is offline |
| Progress, sometimes with **Cancel** | An update is running |
| **Details** | All is well |

**You should now see** no label on a healthy card. If there is one, [Diagnostics](#diagnostics) helps.

## Updating

Update from the card. Your AC keeps running.

1. Press **Update to …** on the card.

<img src="images/tour-update.png" alt="The update dialog, numbered 1 to 3" width="420">

| | What it is |
| :-: | :--- |
| 1 | The version you have, and the new one. |
| 2 | What is new. |
| 3 | **Update** starts it. |

2. Wait. Keep the indoor unit powered.

<img src="images/tour-progress.png" alt="Update progress in the details, and a card on trial" width="420">

| | What it is |
| :-: | :--- |
| 1 | The step running now, out of five. |
| 2 | **Cancel**, only before the adapter restarts. |
| 3 | Trial run on the card. |

The new version is on probation: at least about 30 seconds, longer if Wi-Fi is slow to return. If it does not stay
healthy, the previous version comes back by itself. To update several adapters, use **Update all**.

**You should now see** the new version on the card. If the adapter went back, the card says **Update reverted**.

## Diagnostics

Open **Details**, then **Diagnostics**, to see what the adapter reports.

<img src="images/tour-diagnostics.png" alt="The Diagnostics tab, numbered 1 to 5" width="420">

| | What it is |
| :-: | :--- |
| 1 | The **Diagnostics** tab. |
| 2 | **Live updates** keeps the values fresh. |
| 3 | **Collect diagnostics**: one file for a bug report. |
| 4 | **Copy for support**: a text report. It includes IP and MAC addresses. |
| 5 | Whether your AC is answering. |

To report a problem, press **Collect diagnostics**.

<img src="images/tour-collect.png" alt="The Collect diagnostics dialog, numbered 1 to 3" width="420">

| | What it is |
| :-: | :--- |
| 1 | How long to record. 30 seconds is recommended. |
| 2 | Restart first, for problems at power-up. |
| 3 | Starts recording. Then try the problem again. |

Download the file and attach it to your report. It removes passwords, network addresses and names; it keeps the MAC and
serial number. You need to be a Home Assistant administrator. More in [Diagnostics and support](09-diagnostics-and-support.md#4-collect-diagnostics).

**You should now see** **Your file is ready**, with a **Download** button. The file is kept for 10 minutes.

## Terminal

The **Terminal** tab shows the adapter's live log. The log lines below are invented.

<img src="images/tour-terminal.png" alt="The Terminal tab, numbered 1 to 4" width="420">

| | What it is |
| :-: | :--- |
| 1 | Whether the terminal is connected. |
| 2 | Filters: all, errors, AC bus, system. |
| 3 | The live log. |
| 4 | Type a command, such as `status`, `info` or `reboot`. |

The buttons on top follow, pause, wrap, show times, copy, download and clear.

## Add another adapter

Plug it in and join it to your Wi-Fi. Then it appears above your cards.

<img src="images/add-found.png" alt="The New OpenHVAC adapter found banner, numbered 1 to 3" width="420">

| | What it is |
| :-: | :--- |
| 1 | A new adapter was found. |
| 2 | Its name and address. |
| 3 | Opens the steps to add it. |

Every step, with pictures, is in [Add it from the sidebar](quick_start.md#4-add-it-from-the-sidebar).

## Firmware, going back and resets

In **Details**, the **Overview** tab holds the firmware choices. Open **Advanced** for the rarer ones.

<img src="images/tour-firmware.png" alt="The AC and firmware section, numbered 1 to 4" width="420">

| | What it is |
| :-: | :--- |
| 1 | Which updates you get: **Stable** or **Early access**. |
| 2 | Install a firmware file from your computer. |
| 3 | Go back to the previous version. |
| 4 | What changed in earlier versions. |

**Go back** needs no download. It is off during a trial run, or when there is no version to return to.

Resets are in the card's **⋮** menu.

<img src="images/tour-menu.png" alt="The card's menu, numbered 1 to 5" width="300">

| | What it is |
| :-: | :--- |
| 1 | Choose another AC brand. |
| 2 | Restart. Your AC keeps running. |
| 3 | **Run setup again**: keeps Wi-Fi, forgets connection settings. |
| 4 | **Factory reset**: also forgets your Wi-Fi. |
| 5 | Forget it here. Its ESPHome device stays. |

A factory reset asks you to confirm.

<img src="images/tour-reset.png" alt="The factory reset confirmation on a wide screen, numbered 1 and 2" width="380">

| | What it is |
| :-: | :--- |
| 1 | Read this: the adapter goes offline. |
| 2 | Confirms the reset. |

**After a factory reset you must be next to the adapter** to join its setup hotspot again. On a phone this text may be
cut short on screen.

**You should now see** the adapter restart. After **Run setup again** the card shows **Set up**.

---

Previous: [Quick start](quick_start.md) · Next: [Diagnostics and support](09-diagnostics-and-support.md)
