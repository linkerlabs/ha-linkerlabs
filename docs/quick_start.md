# Quick start

After this page your adapter is on your Wi-Fi, in Home Assistant and ready to use. It takes about ten minutes.

The screenshots use demo data: names, versions and addresses are made up, and the thermostat is a demo entity.
The pictures use the dark theme; the panel follows your Home Assistant theme.

**On this page**

- [Before you start](#before-you-start)
- [1. Install the app](#1-install-the-app)
- [2. Plug in the adapter](#2-plug-in-the-adapter)
- [3. Put it on your Wi-Fi](#3-put-it-on-your-wi-fi)
- [4. Add it from the sidebar](#4-add-it-from-the-sidebar)
- [5. Choose your AC brand](#5-choose-your-ac-brand)
- [6. What you can do now](#6-what-you-can-do-now)
- [Removing](#removing)
- [If it does not work](#if-it-does-not-work)

## Before you start

You need Home Assistant **2026.11 or newer** with the ESPHome integration, and an adapter with firmware on it. A
self-built one is flashed first: [DIY guide](https://github.com/LinkerLabs/openhvac-firmware/blob/main/docs/guides/diy-guide.md).

Have ready the adapter, its cable, and the label with the setup Wi-Fi password. On a LinkerLabs-made adapter the antenna is
already attached; do not pull on its thin cable.

<img src="images/p1-box-contents.jpg" alt="Everything in the box, from above" width="420">

> 📷 **PHOTO TO ADD, P1: what is in the box**
>
> - **Show:** everything laid out from above on a plain dark surface
> - **Numbers we add:** 1 adapter, 2 antenna (attached), 3 cable, 4 label
> - **Hide:** the password, the QR code and the full MAC address
> - **Replace:** **p1-box-contents.jpg**

<img src="images/p2-board-front.jpg" alt="Front of the board, close up" width="420">

> 📷 **PHOTO TO ADD, P2: the adapter close up**
>
> - **Show:** the front of the real board, sharp, straight from above
> - **Numbers we add:** 1 connector to the air conditioner, 2 antenna socket, 3 status LED
> - **Replace:** **p2-board-front.jpg**

<img src="images/p9-label.jpg" alt="The label, password and QR code covered" width="420">

> 📷 **PHOTO TO ADD, P9: the label**
>
> - **Show:** the label close up, so people know where the network name and password are
> - **Numbers we add:** 1 network name, 2 password, 3 QR code
> - **Hide:** cover the password, the QR code and the full MAC address
> - **Replace:** **p9-label.jpg**

## 1. Install the app

This puts LinkerLabs Companion in your Home Assistant sidebar.

You need a free GitHub account: Home Assistant asks for it when you add a repository that is not in its catalog.

<img src="images/p7-install-1.png" alt="Marketplace: Add from link" width="300">
<img src="images/p7-install-2.png" alt="Marketplace: Install" width="300">

> 📷 **PHOTO TO ADD, P7: installing from the Marketplace**
>
> - **Show:** two screenshots of your Home Assistant in dark mode: Add from link with the address typed in, then the Install button
> - **Numbers we add:** 1 Add from link, 2 Install
> - **Hide:** your name, other integrations and notifications
> - **Replace:** **p7-install-1.png**, **p7-install-2.png**

1. Go to **Settings > Marketplace** and select **Add from link** (upper right). Under **GitHub link** enter
   `LinkerLabs/ha-linkerlabs` and select **Add**. The *Open in the Home Assistant Marketplace* link in the
   [README](../README.md) takes you to the same place.
2. If asked to connect GitHub: select **Continue**, open the link shown, enter the code and approve. The connection gives no
   access to private repositories and no permission to change anything.
3. Open **LinkerLabs Companion** in the list and select **Install**, then **Install** again. The first time, Home Assistant
   reminds you that Marketplace content is not reviewed by the Home Assistant project. If a repair asks for a restart, do it.
4. **Settings > Devices & services > Add integration > LinkerLabs**, and choose **Set up the LinkerLabs Companion panel**.

<img src="images/qs-add-integration.png" alt="Searching LinkerLabs under Add integration, then choosing to set up the panel, numbered 1 and 2" width="360">

| | What to press |
| :-: | :--- |
| 1 | **LinkerLabs Companion** in the search results. |
| 2 | **Set up the LinkerLabs Companion panel**, then **Submit**. |

**You should now see** a **LinkerLabs Companion** item in the sidebar.

<img src="images/qs-sidebar.png" alt="Home Assistant's sidebar with LinkerLabs Companion, numbered 1" width="256">

| | What it is |
| :-: | :--- |
| 1 | The panel. On a phone, open the menu first. |

Next, plug in the adapter.

## 2. Plug in the adapter

The adapter goes into the service port inside your indoor unit.

> [!WARNING]
> **Switch the air conditioner off at the breaker**, and keep it off until the cover is closed again. The remote is not
> enough: there is mains voltage inside. Keep the board and cable away from mains wires, moving parts and water.
> The straight cable is only for CN105: on other ports it can swap power and ground.

<img src="images/p4-plug-in-1.jpg" alt="Breaker switched off" width="250">
<img src="images/p4-plug-in-2.jpg" alt="CN105 socket, empty" width="250">
<img src="images/p4-plug-in-3.jpg" alt="Cable plugged in" width="250">

> 📷 **PHOTO TO ADD, P4: plugging it in**
>
> - **Show:** three photos from the same distance: the breaker switched off, the empty CN105 socket, the cable plugged in
> - **Numbers we add:** 1 breaker off, 2 CN105 socket, 3 cable seated
> - **Replace:** **p4-plug-in-1.jpg**, **p4-plug-in-2.jpg**, **p4-plug-in-3.jpg**

1. Switch the breaker off.
2. Check the port and the cable ([ports at a glance](https://github.com/LinkerLabs/openhvac/blob/main/docs/compatibility.md#ports-at-a-glance)).
3. Plug the adapter into your indoor unit's communication port and place it safely.
4. Place the antenna away from mains wires, without bending or pinching its cable.
5. Close the cover, then switch the breaker on again.

<img src="images/p5-board-in-unit.jpg" alt="Adapter in its place, before the cover closes" width="420">

> 📷 **PHOTO TO ADD, P5: the adapter in its place**
>
> - **Show:** the adapter inside the unit just before the cover closes, with the breaker off
> - **Numbers we add:** 1 adapter, 2 antenna, 3 cable route, 4 mains area to keep away from
> - **Hide:** the serial number of the unit
> - **Replace:** **p5-board-in-unit.jpg**

**You should now see** the unit working as before. Next, give the adapter your Wi-Fi.

<a id="2-put-the-adapter-on-your-wi-fi"></a>

## 3. Put it on your Wi-Fi

The adapter opens its own Wi-Fi network, so you can tell it yours.

<img src="images/p6-wifi-1.png" alt="Setup network in the Wi-Fi list" width="250">
<img src="images/p6-wifi-2.png" alt="Setup page, your network chosen" width="250">
<img src="images/p6-wifi-3.png" alt="Credentials Saved" width="250">

> 📷 **PHOTO TO ADD, P6: the setup Wi-Fi on a phone**
>
> - **Show:** three phone screenshots: the setup network in the Wi-Fi list, the setup page with your network chosen, "Credentials Saved"
> - **Numbers we add:** 1 setup network, 2 your network, 3 Connect Controller, 4 saved
> - **Hide:** your Wi-Fi name and password and the neighbours' networks
> - **Replace:** **p6-wifi-1.png**, **p6-wifi-2.png**, **p6-wifi-3.png**

1. With a phone or laptop join the Wi-Fi network **`OpenHVAC XXXXXX Setup`**, where `XXXXXX` is the last six characters of
   the adapter's MAC address (printed on its label), so several new adapters can be told apart. A LinkerLabs-made adapter
   asks for its own hotspot password; the hotspot of a self-built one is open.
   - **Scanning the Wi-Fi QR code?** Unlock your phone first. Do not scan it from the lock screen.
   - **Without the QR code:** open the phone's Wi-Fi settings, select `OpenHVAC XXXXXX Setup` and type the hotspot password from the label.
   - **After joining, wait a few seconds** for the setup page to open.
2. Select your home network in the list, or type its name if it is not shown. Type its password and press **Connect Controller**.

**Your phone does not confirm that it worked, and that is normal.** The setup hotspot has no internet, so the phone may say
"No internet" while you are on it. After **Connect Controller** the page says "Credentials Saved", then the hotspot
disappears. This does not mean that the password was right: the adapter tries it only afterwards.

- If your phone does not return to your home Wi-Fi by itself, select it in the Wi-Fi settings.
- The adapter's LED shows progress (firmware `0.1.0-rc.5` or newer): slow, even flashing means it is still waiting for
  Wi-Fi, one short flash every 3 seconds means it is connected and healthy.
- If it does not appear in the next step, look for the `OpenHVAC XXXXXX Setup` hotspot again after a minute or two. If it
  is back, repeat this step and check the password.

<img src="images/p10-led-1.gif" alt="LED waiting for Wi-Fi" width="300">
<img src="images/p10-led-2.gif" alt="LED connected" width="300">

> 📷 **PHOTO TO ADD, P10: the LED**
>
> - **Show:** a short clip (5 to 10 seconds each) of the LED waiting for Wi-Fi, then connected
> - **Numbers we add:** left: waiting, right: connected
> - **Replace:** **p10-led-1.gif**, **p10-led-2.gif**

**You should now see** the setup network disappear. Next, add the adapter in Home Assistant.

<a id="3-add-it-from-the-sidebar"></a>

## 4. Add it from the sidebar

Open **LinkerLabs Companion**. Within a minute your adapter appears at the top, in a box with a blue border.

<img src="images/qs-adapter-found.png" alt="From LinkerLabs Companion in the sidebar to the New OpenHVAC adapter found banner, numbered 1 to 3" width="380">

| | What to do |
| :-: | :--- |
| 1 | Open the panel. On a phone, open the menu first. |
| 2 | Your new adapter, with its name and address. |
| 3 | Press **Set up adapter**. It may say **Add adapter** instead. |

The demo already has two adapters. With your first one, only the new adapter is there.

**Nothing there yet?** Until an adapter is found, the panel looks like this. Give it a minute, or press **Add an adapter** for help.

<img src="images/add-empty.png" alt="The empty panel with three instructions and an Add an adapter button" width="420">

| | What it is |
| :-: | :--- |
| 1 | The three things to do. |
| 2 | Opens the step-by-step dialog. |

The dialog **Add an adapter** has four steps: Connect, Add, Name, AC brand. If an adapter is already found, it opens at
**Add**.

### Connect

The panel looks for adapters. After 90 seconds it offers a checklist.

<img src="images/add-connect.png" alt="The Connect step with its checklist, numbered 1 to 4" width="420">

| | What it is |
| :-: | :--- |
| 1 | Your progress through the four steps. |
| 2 | It is still looking. |
| 3 | What to check if nothing appears. |
| 4 | Add it by hand with its IP address. |

### Add

<img src="images/add-add.png" alt="The Add step, numbered 1 to 3" width="420">

| | What it is |
| :-: | :--- |
| 1 | Step 2 of 4. |
| 2 | Room, optional. Shown if you have areas. |
| 3 | Adds it to Home Assistant. |

Press **Set up adapter**. If Home Assistant needs something only you can give, such as an encryption key, you get a link
to its own screen. LinkerLabs never asks for the key.

### Name

<img src="images/add-name.png" alt="The Name step, numbered 1 to 3" width="420">

| | What it is |
| :-: | :--- |
| 1 | A name for the thermostat card. |
| 2 | **Skip**: name it later from the card's menu. |
| 3 | **Save name**, after typing one. |

**You should now see** the AC brand step. An adapter that was set up before says **was already set up** instead: choose
**Keep it** or **Change AC brand**.

## 5. Choose your AC brand

This tells the adapter which air conditioner it talks to. The same choice opens later from **Set up** on the card.

<img src="images/ac-brand.png" alt="Choosing the brand and confirming, numbered 1 to 4" width="420">

| | What it is |
| :-: | :--- |
| 1 | Your AC brand. **Current** is already installed. |
| 2 | Skip for now. |
| 3 | Which port and cable to use. |
| 4 | Confirms. For another brand it says **Install**. |

The picture shows a Mitsubishi release that does not exist yet, so your list looks different today.

The wizard lists only brands that have a published firmware release. A brand with only a pre-release is marked
**Early access only**; you accept Early access with a checkbox on the next screen. If you pick a brand other than the one
the adapter runs, that firmware is installed over your network and verified before it is kept.

Today the only release is an early Hisense test image. Hisense is experimental: it needs an external RS485 transceiver on
the UART board; it is planned natively with the RS485 board. Do not pick it for another brand. If your brand is not listed
(Mitsubishi Electric has no release yet), build the firmware from source with
[openhvac-firmware](https://github.com/linkerlabs/openhvac-firmware) and select **Later**: the thermostat does not depend
on the wizard.

<img src="images/ac-done.png" alt="The All set screen" width="420">

| | What it is |
| :-: | :--- |
| 1 | Set up, and your AC answers. |
| 2 | Closes the dialog. |

**You should now see** **All set**. If it says **your AC isn't answering yet**, check the connector and that the indoor
unit has power.

<a id="4-what-next"></a>

## 6. What you can do now

Everything below is in the **LinkerLabs Companion** panel. [What you can do in the panel](panel-tour.md) shows each screen.

| To | Do this |
| :--- | :--- |
| Update one adapter | **Update to …** on its card shows what is new, then **Update**. A new version runs on probation and goes back by itself if it is not healthy |
| Update several | **Update all** at the top of the panel |
| Read what changed earlier | Card menu, **Version history** |
| Get new firmware early | **Details**, **Overview**, **AC & firmware**: choose **Early access** |
| Go back | **Details**, **Overview**, **AC & firmware**, **Advanced**, **Go back** |
| Install a firmware file yourself | [Step by step](panel-tour.md#install-a-firmware-file-yourself) |
| Rename | Card menu, **Rename** |
| Keep notes (indoor and outdoor model, location), turn on verbose debugging | Card menu, **Settings & notes** |
| Restart, change AC brand, run setup again, factory reset | Card menu ([what the resets erase](04-adding-an-adapter.md#starting-over)) |
| Watch the adapter's live log | The **Terminal** tab; quick commands `status`, `info` and `reboot` |

Your thermostat controls stay where Home Assistant puts them: on the adapter's ESPHome device. Put its thermostat card on a
dashboard, and this is what you get:

<img src="images/thermostat.png" alt="Home Assistant's thermostat card: cooling to 23 degrees, with mode buttons" width="360">

* **Something wrong?** The card's health label says what; see [Diagnostics and support](09-diagnostics-and-support.md).
* **How does it work?** Read the [book](README.md), starting with the [overview](01-overview.md).

## Removing

* **One adapter:** card menu, **Remove from LinkerLabs**. It stays in ESPHome, so the thermostat keeps working, and you can add
  it again. Removing the adapter's ESPHome device removes it from LinkerLabs too. Neither changes its firmware.
* **The whole integration:** in **Settings, Devices & services, LinkerLabs** delete every entry, then open the
  repository in **Settings > Marketplace**, choose **Uninstall** from its three dots menu and restart if asked. Downloaded firmware files may remain in `.storage/openhvac_cache`; you can delete that folder.

## If it does not work

* **No sidebar item:** Home Assistant loads an integration only when it has an entry. Add **LinkerLabs Companion** (step 1.4).
* **The adapter never appears:** it must be on the same network as Home Assistant. An adapter still in its setup hotspot is not
  visible. Some routers block mDNS between VLANs.
* **Home Assistant asks for an encryption key after you deleted an adapter:** see
  [the key-prompt question](06-security.md#deleted-an-adapter-and-home-assistant-asks-for-its-encryption-key).

---

Previous: [README](../README.md) · Next: [What you can do in the panel](panel-tour.md)
