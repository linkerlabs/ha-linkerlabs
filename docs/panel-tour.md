# What you can do in the panel

After this page you can find your way around the panel, read an adapter's card, update it, check its health and undo a
change.

The screenshots use demo data: names, versions and addresses are made up, and the thermostat is a demo entity. No Mitsubishi
firmware release exists yet, so your version numbers will differ. The pictures use the dark theme; the panel follows your
Home Assistant theme.

**On this page**

- [Where everything is](#where-everything-is)
- [The top bar](#the-top-bar)
- [The card](#the-card)
- [Health at a glance](#health-at-a-glance)
- [Updating](#updating)
- [Install a firmware file yourself](#install-a-firmware-file-yourself)
- [The details window](#the-details-window)
- [Add another adapter](#add-another-adapter)
- [The menu and resets](#the-menu-and-resets)

## Where everything is

The panel is one page inside Home Assistant.

<img src="images/tour-map.png" alt="The whole Home Assistant window with the panel, numbered 1 to 5" width="900">

| | What it is |
| :-: | :--- |
| 1 | **LinkerLabs Companion** in the sidebar opens the panel. |
| 2 | [The top bar](#the-top-bar). |
| 3 | A new adapter: [Add another adapter](#add-another-adapter). |
| 4 | [One card per adapter](#the-card). |
| 5 | The card's buttons: [The card](#the-card). |

On a phone it looks like this.

<img src="images/tour-map-phone.png" alt="The panel on a phone, numbered 1 to 5" width="330">

On a phone, **1** is Home Assistant's menu button: the sidebar, with **LinkerLabs Companion**, is behind it. The other numbers
mean the same.

Start at the top.

## The top bar

**Where:** the strip across the top of the panel (2 on the map). It works on all your adapters at once.

<img src="images/tour-top.png" alt="The top bar on a narrow screen, numbered 1 to 5" width="600">

| | What it is |
| :-: | :--- |
| 1 | Home Assistant's menu button, on narrow screens. |
| 2 | **Add adapter**. On a wide screen it shows those words. |
| 3 | **Update all**. Only there when an update is waiting. |
| 4 | **Check for firmware updates** now. |
| 5 | How many adapters you have, and what needs you. |

With more than six adapters, a search box appears under the bar. Below the bar are your cards.

## The card

**Where:** in the middle of the panel, one box per adapter (4 and 5 on the map).

<img src="images/tour-card.png" alt="An adapter card, numbered 1 to 7" width="420">

| | What it is |
| :-: | :--- |
| 1 | Status dot. A healthy adapter shows only this green dot. |
| 2 | Status label. It appears for everything except healthy. |
| 3 | Main button. It changes with the adapter's state. |
| 4 | **Details**: everything about this adapter. |
| 5 | Its device page in Home Assistant, with the thermostat. |
| 6 | Live terminal. |
| 7 | More actions: [the menu](#the-menu-and-resets). |

The card also shows the AC brand and room, the firmware version (**Early access** marks a pre-release), the time since the last
restart and the Wi-Fi signal. The lock means Home Assistant holds this adapter's security key. Tapping the upper part of the
card also opens the details.

### To the thermostat

The thermostat is not in the panel. It is on the adapter's device page, and on any dashboard you add it to.

<img src="images/strip-thermostat.png" alt="From the card to the device page to the thermostat, numbered 1 and 2" width="340">

| | What to press |
| :-: | :--- |
| 1 | The square with an arrow, on the card. |
| 2 | The climate entry under **Controls**. The thermostat opens. |

The demo device page belongs to Home Assistant's demo integration; yours belongs to ESPHome. Back in the panel, the dot and the
label tell you how each adapter is doing.

## Health at a glance

**Where:** the dot by the picture and the label at the top right of a card (1 and 2 in [The card](#the-card)).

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

<img src="images/p11-cable-seated-1.jpg" alt="Cable fully in" width="300">
<img src="images/p11-cable-seated-2.jpg" alt="Cable not fully in" width="300">

> 📷 **PHOTO TO ADD, P11: the cable seated and not seated**
>
> - **Show:** the connector on the adapter pushed fully in, next to one that is slightly out. The air conditioner is off
> - **Numbers we add:** 1 correct, 2 not fully in
> - **Replace:** **p11-cable-seated-1.jpg**, **p11-cable-seated-2.jpg**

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

**You should now see** no label on a healthy card. If there is one, [Diagnostics](#diagnostics) helps. Next: what to do when the label says **Update ready**.

## Updating

**Where:** the main button at the bottom left of a card. Your AC keeps running during an update.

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

If you have a firmware file of your own, install it as below.

## Install a firmware file yourself

Do this to run a build of your own, or a release file you downloaded. Normally **Update to …** is all you need.

**Get the file.** It must be the `.ota.bin`:

- from [GitHub Releases](https://github.com/LinkerLabs/openhvac-firmware/releases) (today only the Hisense test image, which
  needs an external RS485 transceiver), or
- your own build: `python build.py --brand mitsubishi` puts `openhvac-mitsubishi-<version>.ota.bin` in `diy/mitsubishi/`.

<img src="images/p12-release-files.png" alt="GitHub release: the .ota.bin file" width="420">

> 📷 **PHOTO TO ADD, P12: the right file on GitHub**
>
> - **Show:** a screenshot of a firmware release page with its list of files open
> - **Numbers we add:** 1 the `.ota.bin` to download, 2 the `.factory.bin` not to use
> - **Hide:** your GitHub account picture
> - **Replace:** **p12-release-files.png**

The `.factory.bin` is for flashing by cable and is refused here.

<img src="images/strip-firmware.png" alt="From the card's details to Advanced, Choose file and browse, numbered 1 to 4" width="340">

| | What to press |
| :-: | :--- |
| 1 | Open **Details** on the card; stay on **Overview**. |
| 2 | Scroll down to **AC & firmware** and open **Advanced**. |
| 3 | **Choose file**. |
| 4 | **browse**, then pick the file. |

The panel checks the file before anything is sent.

<img src="images/manual-file.png" alt="A checked file, ready to install, numbered 1 to 3" width="362">

| | What it is |
| :-: | :--- |
| 1 | The file you picked. |
| 2 | Version and **AC brand** read from the file. |
| 3 | **Install**. |

**Read AC brand before you press Install.** The check does not compare it with your AC: a file for another brand installs too.

<img src="images/p13-manual-install-1.png" alt="File checked, AC brand matches" width="250">
<img src="images/p13-manual-install-2.png" alt="Progress" width="250">
<img src="images/p13-manual-install-3.png" alt="Card with the new version" width="250">

> 📷 **PHOTO TO ADD, P13: a real manual install**
>
> - **Show:** three screenshots of your own adapter: the checked file, the progress, and the card with the new version
> - **Numbers we add:** 1 AC brand matches, 2 progress, 3 new version
> - **Hide:** IP address and full MAC address
> - **Replace:** **p13-manual-install-1.png**, **p13-manual-install-2.png**, **p13-manual-install-3.png**

Then it goes like any update: the same [progress steps](#updating), a trial run, and the previous version comes back by itself
if the new one is not healthy.

What stops it:

- The file does not end in `.ota.bin`, is larger than 1.98 MB, or is not an OpenHVAC firmware image.
- The adapter is offline.
- An update or a trial run is in progress: **Choose file** is greyed out.
- You are not a Home Assistant administrator.

**You should now see** the new version on the card. The rest of what an adapter knows is in its details.

## The details window

<img src="images/strip-details.png" alt="From the sidebar to the card to its details, numbered 1 to 3" width="340">

| | What to press |
| :-: | :--- |
| 1 | **LinkerLabs Companion** in the sidebar. |
| 2 | **Details** on the card. |
| 3 | A tab. |

On a phone the details open inside the card. On a wide screen they open in a window:

<img src="images/tour-details.png" alt="The details window on a wide screen, its four tabs numbered" width="900">

| | What it is |
| :-: | :--- |
| 1 | **Overview**: health, security, [firmware](#firmware-and-going-back). |
| 2 | [**Diagnostics**](#diagnostics). |
| 3 | [**Terminal**](#terminal). |
| 4 | **Settings**: notes about this adapter, verbose debugging. |

### Firmware and going back

**Where:** **Details**, **Overview**, lower down (tab 1). Open **Advanced** for the rarer choices.

<img src="images/tour-firmware.png" alt="The AC and firmware section, numbered 1 to 4" width="420">

| | What it is |
| :-: | :--- |
| 1 | Which updates you get: **Stable** or **Early access**. |
| 2 | Install a firmware file from your computer. |
| 3 | Go back to the previous version. |
| 4 | What changed in earlier versions. |

**Go back** needs no download. It is off during a trial run, or when there is no version to return to. Next, the other tabs.

### Diagnostics

**Where:** **Details**, second tab (tab 2). It shows what the adapter reports.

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

### Terminal

**Where:** **Details**, third tab (tab 3), or the terminal button on the card. It shows the adapter's live log. The log lines below are invented.

<img src="images/tour-terminal.png" alt="The Terminal tab, numbered 1 to 4" width="420">

| | What it is |
| :-: | :--- |
| 1 | Whether the terminal is connected. |
| 2 | Filters: all, errors, AC bus, system. |
| 3 | The live log. |
| 4 | Type a command, such as `status`, `info` or `reboot`. |

<img src="images/p14-terminal-real.png" alt="Terminal after typing status" width="420">

> 📷 **PHOTO TO ADD, P14: a real terminal**
>
> - **Show:** a screenshot of the Terminal tab on your own adapter after typing `status`
> - **Numbers we add:** 1 the command, 2 the answer
> - **Hide:** IP address, full MAC address and Wi-Fi name in the log lines
> - **Replace:** **p14-terminal-real.png**

The buttons on top follow, pause, wrap, show times, copy, download and clear.

That was one adapter. The next one is added from the same panel.

## Add another adapter

**Where:** the blue-bordered banner above your cards (3 on the map). Plug the new adapter in and join it to your Wi-Fi first.

<img src="images/add-found.png" alt="The New OpenHVAC adapter found banner, numbered 1 to 3" width="420">

| | What it is |
| :-: | :--- |
| 1 | A new adapter was found. |
| 2 | Its name and address. |
| 3 | Opens the steps to add it. |

Every step, with pictures, is in [Add it from the sidebar](quick_start.md#4-add-it-from-the-sidebar). Last: the menu on each
card.

## The menu and resets

**Where:** the **⋮** button at the bottom right of a card (7 in [The card](#the-card)).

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

<img src="images/p15-reset-hotspot.png" alt="Setup network is back" width="250">

> 📷 **PHOTO TO ADD, P15: after a factory reset**
>
> - **Show:** a phone screenshot of the Wi-Fi list with the setup network back again
> - **Numbers we add:** 1 setup network is back
> - **Hide:** your Wi-Fi name and the neighbours' networks
> - **Replace:** **p15-reset-hotspot.png**

**You should now see** the adapter restart. After **Run setup again** the card shows **Set up**.

---

Previous: [Quick start](quick_start.md) · Next: [Diagnostics and support](09-diagnostics-and-support.md)

