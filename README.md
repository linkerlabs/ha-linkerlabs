<div align="center">

# LinkerLabs Companion for Home Assistant

### Find, set up, monitor and update your LinkerLabs devices, all on your own network

**100% local &bull; No cloud &bull; One device, one card &bull; Safe firmware updates over your LAN**

[![Marketplace custom repository](https://img.shields.io/badge/Marketplace-Custom%20Repository-orange.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![Home Assistant 2026.11+](https://img.shields.io/badge/Home%20Assistant-2026.11%2B-18bcf2?logo=home-assistant&logoColor=white)](https://www.home-assistant.io)
[![Python 3.12+](https://img.shields.io/badge/Python-3.12%2B-3776AB?logo=python&logoColor=white)](pyproject.toml)
[![Code style: ruff](https://img.shields.io/badge/code%20style-ruff-261230.svg)](https://docs.astral.sh/ruff/)
[![Checks](https://github.com/LinkerLabs/ha-linkerlabs/actions/workflows/checks.yml/badge.svg)](.github/workflows/checks.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

<!-- coverage:start -->
![Python coverage](https://img.shields.io/badge/python%20coverage-not%20measured-lightgrey)
![Frontend coverage](https://img.shields.io/badge/frontend%20coverage-not%20measured-lightgrey)
<!-- coverage:end -->

<a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=LinkerLabs&repository=ha-linkerlabs&category=integration"><strong>Open in the Home Assistant Marketplace</strong></a>
&nbsp;
<a href="https://my.home-assistant.io/redirect/config_flow_start/?domain=linkerlabs">
  <img src="https://my.home-assistant.io/badges/config_flow_start.svg" alt="Add Integration" />
</a>

<img src="docs/images/panel-overview.png" alt="The LinkerLabs Companion panel in Home Assistant, with a thermostat card for one air conditioner" width="900">
<p><em>Your air conditioner as a Home Assistant thermostat, and the panel that looks after the adapter. Demo data.</em></p>

</div>

<img src="docs/images/p8-finished.jpg" alt="Thermostat on a phone, real AC running behind it" width="420">

> 📷 **PHOTO TO ADD, P8: it works**
>
> - **Show:** a phone with the thermostat card in front, the real air conditioner running behind it
> - **Hide:** anything private in the room
> - **Replace:** **p8-finished.jpg**

<div align="center">

[Quick start](docs/quick_start.md) &nbsp;&bull;&nbsp; [What you can do](docs/panel-tour.md) &nbsp;&bull;&nbsp; [Troubleshooting](#troubleshooting) &nbsp;&bull;&nbsp; [Documentation](docs/README.md) &nbsp;&bull;&nbsp; [Contributing](#contributing)

</div>

---

## What it is

**LinkerLabs Companion** adds a sidebar panel to Home Assistant for LinkerLabs hardware. From it you find new adapters on your
network, add them in one click, watch their health and keep their firmware up to date from published releases, without compiling
anything or opening the ESPHome dashboard.

Today it supports the **OpenHVAC** adapter: a small ESP32 board that plugs into the service port of a mini-split air conditioner
or heat pump and speaks its native serial bus. The connector has a different name per maker (`CN105`, `S21`, `CN-CNT`,
`SmartPort`); electrically it is 5 V UART (Mitsubishi, Daikin, Midea, Panasonic) or RS485 (Hisense). Heating, cooling, fan and vanes
are ordinary Home Assistant `climate` entities provided by **ESPHome**; this app is the companion that looks after the adapter
itself.

## Highlights

| | |
| :--- | :--- |
| **One app for every adapter** | Discovery, setup, health and updates in a single panel |
| **One device, one card** | Attaches to the adapter's ESPHome device, so Home Assistant never shows a duplicate |
| **Safe firmware updates** | Pushed over your LAN, verified by SHA-256, tried on probation and rolled back automatically if the new image is not healthy |
| **Hardware health at a glance** | Power rail, serial bus errors, Wi-Fi, boot history, with Repairs in Home Assistant when something needs you |
| **Genuine hardware badge** | Boards signed at the factory are marked genuine; community boards work exactly the same |
| **Support in one click** | A redacted, one-file report instead of "turn on debug logging for everything" |
| **Local only** | No account, no cloud. The only outbound traffic is to GitHub for firmware releases |

## How it works

```mermaid
flowchart LR
    ac["Air conditioner<br/>(serial service port)"] --- board["OpenHVAC adapter<br/>ESP32 + ESPHome"]
    board <-- "Native API 6053" --> esphome["ESPHome integration<br/>(climate, sensors)"]
    board <-- "Native API, OTA 3232,<br/>diagnostics 8888" --> app["LinkerLabs Companion<br/>(this repository)"]
    esphome --> user(("You"))
    app --> panel["Sidebar panel"] --> user
```

Two planes that never touch: ESPHome carries the thermostat; LinkerLabs carries the lifecycle (adoption, updates, health,
diagnostics). A firmware update can never interrupt your thermostat, and an ESPHome change never breaks us. The full story is in
the [documentation](docs/README.md).

## Quick start

1. **Install**: **Settings > Marketplace > Add from link**, enter `LinkerLabs/ha-linkerlabs`, then install it. Then
   **Settings > Devices & services > Add integration > LinkerLabs**.
2. **Put the adapter on your Wi-Fi** through its setup hotspot (`OpenHVAC XXXXXX Setup`, with the adapter's MAC tail).
3. **Open LinkerLabs Companion** in the sidebar and press **Set up adapter** when it appears.

Step by step, with pictures: **[docs/quick_start.md](docs/quick_start.md)**, then
**[what you can do in the panel](docs/panel-tour.md)**. Requires Home Assistant **2026.11** or
newer with the ESPHome integration.

## Supported hardware

### OpenHVAC adapter: UART today, RS485 planned

The board built and supported today is the UART Rev 1.0. A UART Rev 1.1 and an RS485 board are designed but not built yet; RS485
is planned for a future release.

| Brand | Firmware status |
| :--- | :--- |
| **Mitsubishi Electric** | **Testers wanted.** Main brand. No release published yet, build from source; not yet run on a real unit |
| **Daikin** | Planned (experimental, build from source) |
| **Midea** *(Carrier, Pioneer, MrCool)* | Planned (experimental, build from source) |
| **Panasonic** | Planned (experimental, build from source) |
| **Hisense** | Experimental: needs an external RS485 transceiver on the UART board; planned natively with the RS485 board. An early test image (pre-release) exists |

Which connector your unit has and how to wire it: [ports at a glance](https://github.com/LinkerLabs/openhvac/blob/main/docs/compatibility.md#ports-at-a-glance), or try the
[compatibility checker](https://linkerlabs.github.io/openhvac/).

The Mitsubishi firmware adds vertical and horizontal vanes, outdoor temperature and compressor frequency to the climate entity.

Some indoor-unit models need inverted serial lines; when the release catalog publishes a model-specific **recipe** for one, the
app can apply it ([details](docs/05-firmware-updates.md#recipes-model-specific-connection-settings)).

## Documentation

The documentation is a book for engineers: read it front to back, or jump to the chapter you need.

| | Chapter | |
| :-: | :--- | :--- |
| 1 | [Overview](docs/01-overview.md) | What this is and why it is built this way |
| 2 | [Architecture](docs/02-architecture.md) | How the pieces fit; how a board appears and leaves |
| 3 | [Data flow](docs/03-data-flow.md) | The three tiers: control, events, on-demand diagnostics |
| 4 | [Adding an adapter](docs/04-adding-an-adapter.md) | Adoption, the setup wizard, resets |
| 5 | [Firmware updates](docs/05-firmware-updates.md) | OTA, probation, rollback, recipes |
| 6 | [Security](docs/06-security.md) | Keys, encrypted channels, authenticity |
| 7 | [Identity and events](docs/07-identity-and-events.md) | What the board promises; events for automations |
| 8 | [The panel](docs/08-the-panel.md) | Preact, Shadow DOM, how to add a feature |
| 9 | [Diagnostics and support](docs/09-diagnostics-and-support.md) | Health, Repairs, activity log, Collect diagnostics |
| 10 | [Developing and testing](docs/10-developing-and-testing.md) | Test layers, the rig, scripts |
| 11 | [Quality and lessons](docs/11-quality-and-lessons.md) | Known debt and what we learned |

The OpenHVAC firmware, its wire contract and the hardware live in their own repositories; the chapters link to them instead of
copying them.

## Troubleshooting

* **No sidebar item.** Home Assistant loads an integration only when it has an entry. Add **LinkerLabs Companion**
  (*Add integration*).
* **The adapter never appears.** It must be on the same network as Home Assistant. An adapter still in its setup hotspot is not
  visible, and some routers block mDNS between VLANs.
* **Home Assistant asks for an encryption key after you deleted an adapter.** This is an open question we investigated;
  [what we found and what to do](docs/06-security.md#deleted-an-adapter-and-home-assistant-asks-for-its-encryption-key).
  Take a Home Assistant **backup** before deleting anything: it holds the keys.
* **Something looks wrong with one adapter.** Open its Diagnostics: the health banner, then *Show activity log*, then
  *Collect diagnostics* ([chapter 9](docs/09-diagnostics-and-support.md#4-collect-diagnostics)).
* **Reporting a bug.** Open the adapter in the panel, go to **Diagnostics**, choose **Collect diagnostics**, download the zip
  and attach it to a new issue. Addresses, passwords and your adapter's name are removed; the MAC and serial are kept.
* **Logs.** Home Assistant's global debug log also prints every ESPHome client message. For a clean trail enable only
  ```yaml
  logger:
    default: warning
    logs:
      custom_components.linkerlabs.activity: debug
  ```

## Contributing

Issues and pull requests are welcome. Start with the [overview](docs/01-overview.md) and the chapter for the area you will
touch; [chapter 10](docs/10-developing-and-testing.md) explains how to run everything.

```bash
pytest                                  # unit tests (Home Assistant is stubbed)
python scripts/run_ha_tests.py          # tests against a real Home Assistant core, in Docker
cd frontend && npm ci && npm test && npm run build
python scripts/check_docs.py            # links and paths in these documents
```

Ground rules, in short: never block the event loop, one device one card, every long process is a typed state machine, the panel
shows what the board reports or `—`, and no secrets in the repository. They are explained, with the reasons, in the
[overview](docs/01-overview.md#the-rules-the-code-is-held-to).

## License and credits

Licensed under the [MIT License](LICENSE). Built and maintained by [LinkerLabs](https://github.com/LinkerLabs).
Developed with the assistance of AI tools (Claude); every change is reviewed and tested by the maintainers.
