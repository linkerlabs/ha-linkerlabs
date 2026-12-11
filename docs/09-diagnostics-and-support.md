# 9. Diagnostics and support

> **In one minute.** When something goes wrong there are four places to look, from quickest to deepest: the **health banner** on
> the card, **Repairs** in Home Assistant, the per-device **activity log**, and a one-click **support report** that packages
> everything a maintainer needs into one redacted zip. Turning on debug logging for all of Home Assistant is never required.

[← The panel](08-the-panel.md)

## 1. Health: one verdict per adapter

`core/node_health.py` resolves one `NodeHealth` per adapter, in strict priority order: `OFFLINE`, `UPDATING`, `MAINTENANCE`,
`VERIFYING`, `NOT_CONFIGURED`, `ROLLED_BACK`, `SAFE_RECOVERY`, `FAULT`, `NO_AC_RESPONSE`, `UPDATE_AVAILABLE`, `OK`. Each carries a
`HealthReasonCode` so the panel can say *why* (for example `key_needed`, `key_prompt`, `cable_disconnected`). The first matching
state wins, so a board that is updating is never also reported as having a fault. The panel renders this verbatim
([chapter 8](08-the-panel.md#the-contract-with-the-backend)).

## 2. Repairs: things that need a human

Home Assistant's **Repairs** page is where the integration raises what a user must act on, one issue per adapter, cleared by
the matching recovery event (the list is in [chapter 3](03-data-flow.md#tier-2-push-first)). One more is fleet-wide: while
discovered adapters are waiting to be added, a single *adapters waiting* notice appears, because Home Assistant gives a custom
panel no badge and a pending repair is the supported way to say "something needs you". It links to the panel and clears itself
at zero.

## 3. The activity log: what happened to this adapter

Home Assistant's debug log is the wrong tool: switching it on also prints ESPHome's client traffic, every service call and every
full telemetry JSON, per board, every few seconds. The **activity log** (`core/activity.py`) keeps the integration's own decisions
instead:

* One line per record: a **source** (`presence`, `telemetry`, `firmware`, `ota`, `failure`, `adopt`, ...), an event name and a few
  scalar fields. **Payloads and exception text are never stored**; anything that is not a short scalar is dropped and text is
  cut at 80 characters.
* A repeat of a recent record (the same slice read again, the same OTA phase) is **counted, not appended**, so a steady state
  costs one line.
* The last **300** records are kept per adapter, in memory, always on. There is also a fleet trail for adding adapters.
* It is shown in the panel (*Diagnostics, Show activity log*), included in the support report and in the downloaded
  diagnostics, and mirrored to the `custom_components.linkerlabs.activity` logger at debug. Enabling that single logger gives the
  same clean stream in Home Assistant's own log.

Reading order for a problem: **health banner, then Repairs, then the activity log**. A typical OTA reads in well under a hundred
lines.

## 4. The support report

*Diagnostics, Collect support report* runs a cancellable job (`support/collector.py`) for one adapter and produces a zip you can
attach to an issue.

```mermaid
flowchart LR
    s["Options:<br/>capture 10, 30 or 60 s,<br/>optional restart first"] --> p1["(restarting)"] --> p2["capturing<br/>the diagnostic stream"] --> p3["reading<br/>the telemetry slices"] --> p4["packaging<br/>+ redaction"] --> p5["ready<br/>(download, kept 10 min)"]
```

`SupportPhase`: `RESTARTING`, `CAPTURING`, `READING`, `PACKAGING`, `READY`, `FAILED`, `CANCELLED`, `EXPIRED`. Progress is pushed to the
panel on every change (`support/watch`), and the finished file is served from a signed, short-lived URL
(`/api/linkerlabs/support/<token>`, admin only).

* **Capture** is one more *subscriber* of the shared terminal session ([chapter 6](06-security.md)).
  It never opens a second connection, so it cannot fight an open Terminal tab, and the session turns verbose debug off again
  when the last subscriber leaves.
* **Every part is built defensively.** A part that cannot be built becomes `{"error": "<ExceptionType>"}` and the bundle is still
  produced. Nothing writes to the board; the only board interaction is reading the telemetry slices, like the Diagnostics tab does.

| File | Content |
| :--- | :--- |
| `README.txt`, `manifest.json` | What was collected, what could not be read, what was removed |
| `node.json` | The adapter as the panel sees it (state, health, firmware, recipe, setup, failures) |
| `telemetry.json` | Everything the board reported when the bundle was made |
| `inventory.json`, `entry.json` | Stored per-adapter data, the integration's configuration for it |
| `activity.json`, `fleet_activity.json`, `restarts.json` | The trails and the restart history |
| `repairs.json`, `versions.json` | Open issues; Home Assistant, integration, Python and library versions |
| `diag_stream.log` | The board's own log for the capture window |
| `ha_log.txt` | Only the lines of Home Assistant's log about this integration and ESPHome devices (the end of a large log) |

The archive is capped at 8 MiB (well below GitHub's attachment limit), file names are validated so unpacking cannot write outside
its own folder, and a container that logs only to stdout simply reports "no log file".

### What leaves the machine

`support/redaction.py` is the **only** policy, and everything passes through `support/bundle.py`:

| Kind | Examples | Support bundle | HA *Download diagnostics* |
| :--- | :--- | :-: | :-: |
| Secrets | passwords, tokens, `noise_psk`, `encryption_key` | removed | removed |
| Network | host, IP, SSID, scanned neighbours | removed | removed |
| Identity | MAC, serial | **kept**, support needs them to find the board | removed |

Secrets are also scrubbed **by exact value** from free text, so the encryption key cannot appear in a log line or in the captured
stream. Never ask a tester for the key.

### Reading a bundle before you trust it

1. `manifest.json`: all `slices` and `parts` are `ok`, `capture.error` is null, `restart` is as asked, `redaction.scrubbed` is sensible.
2. **Leaks.** No raw IPv4 (`grep -E '([0-9]{1,3}\.){3}[0-9]{1,3}'`), no `eyJ` or `ghp_`, no `id_block` or `auth_sig` value, no room
   names, and no other adapters' MACs or device names in `ha_log.txt`, `node.json` or the report.
3. **Noise.** `ha_log.txt` is mostly this adapter's own lines; no `Detected blocking call`, no `Overwriting panel`, no stale Repairs in
   `repairs.json`; `diag_stream.log` has no colour codes and, with *Restart the adapter first*, shows the boot banner.
4. **State** (`bus_status`, `unstable_boots`, `setup_state`, `nvs_used`/`nvs_total`, `uptime_s`) matches what the panel showed.

Tick *Restart the adapter first* for anything about start-up, Wi-Fi or the bus handshake (it is refused offline, on probation or
while busy). Bug reports go through the GitHub issue form, whose last field takes the zip.

## 5. Home Assistant's own diagnostics

*Settings, Devices & services, LinkerLabs, Download diagnostics* uses `diagnostics.py`: a snapshot of the entry (or, for the hub,
of the companion and its waiting candidates) redacted with the stricter Home Assistant convention above.

## Which one do I use?

| Question | Look at |
| :--- | :--- |
| Why is the card amber or red? | The health banner |
| Does Home Assistant want something from me? | Repairs |
| What did the integration just do to this board? | Activity log |
| I need to report a bug | Support report (attach the zip) |
| What does the board print? | The Terminal tab ([chapter 6](06-security.md)) |

---

**Next:** [10. Developing and testing](10-developing-and-testing.md)  ·  [Map of all documents](README.md)
