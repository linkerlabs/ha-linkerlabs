# Quick start

From unboxing to a managed adapter in about ten minutes. You need Home Assistant **2026.10 or newer** with the ESPHome
integration, and your adapter plugged into the air conditioner.

<!-- TODO: screenshots under docs/images/ (placeholders for now). -->

## 1. Install the app

1. Open HACS, go to **Custom repositories**, add `https://github.com/LinkerLabs/ha-linkerlabs` with category **Integration**
   (or use the *Open in HACS* button in the [README](../README.md)).
2. **Download**, then restart Home Assistant.
3. **Settings, Devices & services, Add integration, LinkerLabs**, and choose **Set up the LinkerLabs Companion panel**.
   A **LinkerLabs Companion** item now appears in the sidebar, even before any adapter exists.

> While the repository is private these steps apply to people who have been given access.

## 2. Put the adapter on your Wi-Fi

1. Plug the adapter into your indoor unit's communication port.
2. With a phone or laptop join the Wi-Fi network **`OpenHVAC XXXXXX Setup`**, where `XXXXXX` is the last six characters of the adapter's MAC address (printed on its label), so several new adapters can be told apart.
3. Choose your home network, enter its password and **Save**. The adapter restarts and joins your network.

## 3. Add it from the sidebar

1. Open **LinkerLabs Companion**. Within a minute the adapter appears as **New OpenHVAC adapter found**.
2. Press **Set up adapter**. Home Assistant sets up the ESPHome part and LinkerLabs adds its own, with no extra cards to confirm.
   If a step needs something only you can give (for example an encryption key) the card says so and links to Home Assistant's own
   screen; LinkerLabs never asks for the key.
3. Give the device a name and, optionally, an area.
4. Choose your **AC brand** in the short setup wizard. If it differs from the factory image the firmware is installed for you
   over your network and verified before it is kept.

## 4. What next

* **Update firmware** from the device's menu. A new image runs on probation and goes back by itself if it is not healthy.
* **Something wrong?** The card's health banner says what and why; see [Diagnostics and support](09-diagnostics-and-support.md).
* **How does it work?** Read the [book](README.md), starting with the [overview](01-overview.md).

## If it does not work

* **No sidebar item:** Home Assistant loads an integration only when it has an entry. Add **LinkerLabs Companion** (step 1.3).
* **The adapter never appears:** it must be on the same network as Home Assistant. An adapter still in its setup hotspot is not
  visible. Some routers block mDNS between VLANs.
* **Home Assistant asks for an encryption key after you deleted an adapter:** see
  [the key-prompt question](06-security.md#deleted-an-adapter-and-home-assistant-asks-for-its-encryption-key).
