# Quick start

From unboxing to a managed adapter in about ten minutes. You need Home Assistant **2026.11 or newer** with the ESPHome
integration, and an adapter with firmware on it. A self-built one is flashed first: [DIY guide](https://github.com/LinkerLabs/openhvac-firmware/blob/main/docs/guides/diy-guide.md).

<!-- TODO: screenshots under docs/images/ (placeholders for now). -->

## 1. Install the app

You need a free GitHub account: Home Assistant asks for it when you add a repository that is not in its catalog.

1. Go to **Settings > Marketplace** and select **Add from link** (upper right). Under **GitHub link** enter
   `LinkerLabs/ha-linkerlabs` and select **Add**. The *Open in the Home Assistant Marketplace* link in the
   [README](../README.md) takes you to the same place.
2. If asked to connect GitHub: select **Continue**, open the link shown, enter the code and approve. The connection gives no
   access to private repositories and no permission to change anything.
3. Open **LinkerLabs Companion** in the list and select **Install**, then **Install** again. The first time, Home Assistant
   reminds you that Marketplace content is not reviewed by the Home Assistant project. If a repair asks for a restart, do it.
4. **Settings > Devices & services > Add integration > LinkerLabs**, and choose **Set up the LinkerLabs Companion panel**.
   A **LinkerLabs Companion** item now appears in the sidebar, even before any adapter exists.

## 2. Put the adapter on your Wi-Fi

1. **Switch the air conditioner off at the breaker**, plug the adapter into your indoor unit's communication port and switch it on
   again. Check the port and the cable first ([ports at a glance](https://github.com/LinkerLabs/openhvac/blob/main/docs/compatibility.md#ports-at-a-glance)).
2. With a phone or laptop join the Wi-Fi network **`OpenHVAC XXXXXX Setup`**, where `XXXXXX` is the last six characters of the adapter's MAC address (printed on its label), so several new adapters can be told apart. A LinkerLabs-made adapter asks for its own hotspot password; the hotspot of a self-built one is open.
   - **Scanning the Wi-Fi QR code?** Unlock your phone first. Do not scan it from the lock screen.
   - **Without the QR code:** open the phone's Wi-Fi settings, select `OpenHVAC XXXXXX Setup` and type the hotspot password from the label.
   - **After joining, wait a few seconds** for the setup page to open.
3. Select your home network in the list, or type its name if it is not shown. Type its password and press **Connect Controller**.

**Your phone does not confirm that it worked, and that is normal.** The setup hotspot has no internet, so the phone may say "No internet"
while you are on it. After **Connect Controller** the page says "Credentials Saved", then the hotspot disappears. This does not mean that the
password was right: the adapter tries it only afterwards.

- If your phone does not return to your home Wi-Fi by itself, select it in the Wi-Fi settings.
- It worked when the adapter appears in **LinkerLabs Companion** (next step).
- The adapter's LED shows it too (firmware `0.1.0-rc.5` or newer): slow, even flashing means it is still waiting for Wi-Fi, one short
  flash every 3 seconds means it is connected and healthy.
- If it does not appear, look for the `OpenHVAC XXXXXX Setup` hotspot again after a minute or two. If it is back, repeat steps 2 and 3 and
  check the password.

## 3. Add it from the sidebar

1. Open **LinkerLabs Companion**. Within a minute the adapter appears as **New OpenHVAC adapter found**.
2. Press **Set up adapter**. Home Assistant sets up the ESPHome part and LinkerLabs adds its own, with no extra cards to confirm.
   If a step needs something only you can give (for example an encryption key) the card says so and links to Home Assistant's own
   screen; LinkerLabs never asks for the key.
3. Give the device a name and, optionally, an area.
4. Choose your **AC brand** in the short setup wizard. It lists only brands that have a published firmware release. If you pick
   a brand other than the one the adapter runs, that firmware is installed over your network and verified before it is kept.
   Today the only release is an early Hisense test image, which needs an RS485 transceiver; do not pick it for another brand.
   If your brand is not listed (Mitsubishi Electric has no release yet), build the firmware from source with
   [openhvac-firmware](https://github.com/linkerlabs/openhvac-firmware) and select **Later**: the thermostat does not depend on
   the wizard.

## 4. What next

Everything below is in the **LinkerLabs Companion** panel.

| To | Do this |
| :--- | :--- |
| Update one adapter | **Update to …** on its card shows what is new, then **Update**. A new version runs on probation and goes back by itself if it is not healthy |
| Update several | **Update all** at the top of the panel |
| Read what changed earlier | Card menu, **Version history** |
| Get new firmware early | Choose **Early access** in the adapter's Firmware section |
| Go back, or install a file | **Firmware**, **Advanced** |
| Rename | Card menu, **Rename** |
| Keep notes (indoor and outdoor model, location), turn on verbose debugging | Card menu, **Settings & notes** |
| Restart, change AC brand, run setup again, factory reset | Card menu ([what the resets erase](04-adding-an-adapter.md#starting-over)) |
| Watch the adapter's live log | The **Terminal** tab; quick commands `status`, `info` and `reboot` |

Your thermostat controls stay where Home Assistant puts them: on the adapter's ESPHome device.

* **Something wrong?** The card's health banner says what and why; see [Diagnostics and support](09-diagnostics-and-support.md).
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
