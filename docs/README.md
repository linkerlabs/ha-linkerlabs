# LinkerLabs Companion: the documentation

This is the engineering book for the Home Assistant side of OpenHVAC. It reads front to back as the life of one adapter: what the
project is, how the pieces fit, how a board is found and set up, how its firmware is kept current, how it is secured, and how you
support, test and maintain it. Every chapter opens with a one-minute summary and ends with a link to the next.

> New here? Start with the [overview](01-overview.md). Looking for something specific? Use the reading paths below.

## Reading paths

| You are... | Read |
| :--- | :--- |
| **A user** who wants it running | The [quick start](quick_start.md), then [what you can do in the panel](panel-tour.md), then [diagnostics and support](09-diagnostics-and-support.md) if something is wrong |
| **A new engineer** | 1, 2 and 3, then the chapter for the area you will touch |
| **Working on the panel** | 2, 8, then 10 |
| **Touching firmware updates** | 2, 3, 5, then the [hardware checklist](hardware-test-checklist.md) |
| **Working on keys or authenticity** | 6, 7 |
| **Debugging a board** | 9, then 3 and 5 |
| **Preparing a release** | 10, the [hardware checklist](hardware-test-checklist.md), 11 |

## The chapters

| | Chapter | Question it answers |
| :-: | :--- | :--- |
| 1 | [Overview](01-overview.md) | What is this and why is it built this way? |
| 2 | [Architecture](02-architecture.md) | How do the ESPHome device and our integration fit together, and how does a board appear and leave? |
| 3 | [Data flow](03-data-flow.md) | What arrives from the board, and by which of the three tiers? |
| 4 | [Adding an adapter](04-adding-an-adapter.md) | From discovery to "AC set up": adoption, the wizard, resets |
| 5 | [Firmware updates](05-firmware-updates.md) | OTA, probation, rollback, history, recipes |
| 6 | [Security](06-security.md) | Keys, encrypted channels, authenticity, key loss and the open key-prompt question |
| 7 | [Identity and events](07-identity-and-events.md) | What the board promises, what we promise back, the events for automations |
| 8 | [The panel](08-the-panel.md) | State, Shadow DOM, styling rules, how to add a feature |
| 9 | [Diagnostics and support](09-diagnostics-and-support.md) | Health, Repairs, the activity log, Collect diagnostics |
| 10 | [Developing and testing](10-developing-and-testing.md) | Test layers, the rig, scripts, the bench API |
| 11 | [Quality and lessons](11-quality-and-lessons.md) | Known debt, what went wrong and became a rule, ideas not done |

## Reference

| Document | What it is |
| :--- | :--- |
| [Hardware test checklist](hardware-test-checklist.md) | What to verify on a real board and a real Home Assistant, before a release |
| [Checkpoint](CHECKPOINT.md) | The working log: decisions and findings in order. Raw material; the chapters above are the current truth |
| [Examples](examples/) | Sample files |

## Where the rest of OpenHVAC is documented

The wire contract (events, telemetry, identity) and the firmware itself are specified in the firmware repository; the chapters
link to those pages instead of copying them, so there is one place to correct.
