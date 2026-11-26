# HVAC connection recipes: contract and firmware handoff

> Status (2026-11-26): the Home Assistant side is implemented. Everything under "Firmware repository"
> is a **recommendation** for the `openhvac-firmware` maintainer; this repo never writes there.
> Until the firmware reports `recipe_caps`, the panel shows "Needs a firmware update to change" and
> sends nothing to the board.

## 1. What a recipe is

The brand firmware compiles one UART profile per brand (baud, parity, stop bits; lines not inverted).
Some indoor-unit **models** need something different, mostly inverted RX/TX lines, and later possibly
a different baud or frame format. A recipe is a **model-specific, additive override**: it lists
only the fields that differ, and everything else stays as the brand compiled it.

| Decision | Choice |
| :--- | :--- |
| Granularity | Per brand + model (a recipe may list several models of the same family) |
| Source | `openhvac-firmware/data/recipes/<brand>/<RECIPE_ID>.yaml`, published into `channels.json` |
| Layering | Firmware stores an **override mask**; the brand's compiled profile is always the base |
| Who reports the active recipe | The **firmware**, via telemetry (HA stores nothing about it) |
| Scope now | Line inversion. Baud / parity / stop bits are in the schema but gated behind a firmware capability |
| AC stops answering after apply | Shown as "Didn't work"; the user chooses Go back / Try another / Keep. Never auto-reverted |

## 2. Recipe file (firmware repo, `data/recipes/<brand>/<RECIPE_ID>.yaml`)

```yaml
# data/recipes/hisense/AS-12UW4RYDTV02.yaml
id: AS-12UW4RYDTV02            # optional; defaults to the file name. 1-19 chars, [A-Za-z0-9][A-Za-z0-9._+-]*
name: Hisense AS-12UW4RYDTV02  # optional; shown in the panel. Defaults to id
models:                        # model numbers this recipe applies to; '*' and '?' wildcards allowed
  - AS-12UW4RYDTV02
  - AS-09UW4RYDTV02
uart:                          # ONLY the fields that differ from the brand. At least one.
  inv_rx: true
  inv_tx: true
  # baud: 19200                # one of 1200 2400 4800 9600 19200 38400 57600 115200
  # parity: even               # none | even | odd
  # stop_bits: 2               # 1 | 2
verified: true                 # tested on real hardware
notes: Units with the AEH-W4 module   # optional, one line, shown under the name
```

Validation rules (the generator should reject the file, and HA also drops invalid entries without guessing):

- `id` ≤ 19 characters (NVS stores 20 bytes NUL-terminated); unique per brand.
- `uart` must override at least one field; unknown keys are an error. `poll_ms` is **not** a recipe field (see §4.9).
- `brand` comes from the folder name and must be an existing `yaml/brands/<brand>.yaml`.
- Model matching in HA is case-insensitive and ignores spaces, `-`, `_`, `/` and `.`.

> Open point: a model number longer than 19 characters. For now, give the file a short `id:` and list the
> full model under `models:`.

## 3. `channels.json` additions (schema_version stays 1, additive)

Per brand, next to `stable` / `prerelease` / `history`:

```json
"hisense": {
  "...": "...",
  "uart": { "baud": 9600, "parity": "none", "stop_bits": 1, "inv_rx": false, "inv_tx": false },
  "recipes": [
    {
      "id": "AS-12UW4RYDTV02",
      "name": "Hisense AS-12UW4RYDTV02",
      "models": ["AS-12UW4RYDTV02", "AS-09UW4RYDTV02"],
      "uart": { "inv_rx": true, "inv_tx": true },
      "verified": true,
      "notes": "Units with the AEH-W4 module"
    }
  ]
}
```

- `uart` is the brand's **compiled** profile. Derive it from the `uart:` block of `yaml/brands/<brand>.yaml`
  (`baud_rate`, `parity`, `stop_bits`), not from `compatibility.json`, so it cannot drift from the binary.
- Generator: `toolchain/channels.py::generate_channels_manifest` should load `data/recipes/<brand>/*.yaml`
  for every brand it emits and add both keys. Brands without recipes get `"recipes": []`.
- Older HA versions ignore the new keys; HA tolerates their absence.

## 4. Firmware changes (priority order)

### 4.1 Seed the base from the compiled UART profile (fixes a live bug)
`HvacProtocolConfig` defaults to 9600 8N1 and nothing copies the brand YAML's `uart:` settings into it.
Any save (`set_hvac_polarity`, `set_hvac_recipe`) therefore persists 9600 8N1, and on the next boot
`BusMonitor::setup()` (priority HARDWARE, after the UART component) applies it, which breaks CN105
(2400 8E1) and S21 (2400 8E2). Pass the compiled `baud_rate` / `parity` / `stop_bits` from codegen into
`openhvac_core` and keep them as the immutable **base**.

### 4.2 Record v2: override mask + brand tag
Keep the 32-byte record and bump `CURRENT_RECIPE_VER` to 2. Use the reserved `flags` bits:

| Bits | Meaning |
| :--- | :--- |
| 0-4 | unchanged (inv_rx, inv_tx, parity, stop bits) |
| 5-7 | reserved (flow control / RS-485) |
| 8 | override baud |
| 9 | override parity |
| 10 | override stop_bits |
| 11 | override inv_rx |
| 12 | override inv_tx |
| 24-31 | CRC-8 of the brand slug the record was saved under |

Effective profile = base, with each field whose override bit is set taken from the record.
On load:
- If the brand tag doesn't match, ignore the record. A recipe must never leak across a brand switch; HA also
  erases it before installing another brand.
- **v1 records:** honour the inversion bits only, and ignore baud / parity / stop bits, because those were
  usually the 9600 8N1 defaults written by the bug in 4.1.

### 4.3 New service `apply_hvac_recipe`
```yaml
- service: apply_hvac_recipe
  variables:
    recipe: string      # id, ≤19 chars ("custom" for user-built overrides)
    overrides: int      # bit0 baud, bit1 parity, bit2 stop_bits, bit3 inv_rx, bit4 inv_tx
    baud: int           # ignored unless overridden
    parity: int         # 0 none, 1 even, 2 odd
    stop_bits: int      # 1 | 2
    inv_rx: bool
    inv_tx: bool
  then:
    - lambda: 'id(core_system)->bus().apply_recipe(recipe, overrides, baud, parity, stop_bits, inv_rx, inv_tx);'
```
- Validate every overridden field: baud in the allowed list, parity 0-2, stop bits 1-2. If anything is invalid,
  reject the whole call and change nothing.
- Merge with the base, apply live, then persist one record.
- Baud / parity / stop overrides are rejected unless `UART_FORMAT` is supported (4.8).

Note that HA's `overrides` bit layout (bits 0-4) is not the NVS bit layout (bits 8-12); map between them in C++.

### 4.4 `reset_hvac_config` returns to the base
Erase the record, then apply the **compiled base** live, not `HvacProtocolConfig{}` (9600 8N1). HA calls this
for "Standard" and before installing another brand's firmware.

### 4.5 Retire the full-record services
`set_hvac_polarity`, `set_hvac_recipe` and `set_hvac_config` overwrite the whole record.
- Either remove them, or make `set_hvac_polarity` update only the inversion bits and their override bits.
- HA no longer calls any of them.

### 4.6 Telemetry
Keep each slice ≤ 350 bytes. `driver` currently carries the recipe name, so rename it rather than duplicating it.

| Slice | Key | Type | Meaning |
| :--- | :--- | :--- | :--- |
| static | `recipe_caps` | int | bit0 `LAYERED` (4.2-4.4 implemented), bit1 `UART_FORMAT` (4.8) |
| bus (+ live) | `recipe` | str | active recipe id, `""` when on the base |
| bus (+ live) | `recipe_src` | str | `"compiled"` or `"nvs"` |
| bus (+ live) | `recipe_ovr` | int | override mask, HA bit layout (bit0 baud … bit4 inv_tx) |
| bus (+ live) | `uart_cfg` | int | **effective** flags: bit0 inv_rx, bit1 inv_tx, bit2-3 parity, bit4 2 stop bits |
| bus (+ live) | `baud` | int | effective baud (already sent) |

HA treats a missing `recipe_caps` as legacy firmware and doesn't offer recipes. It only trusts a recipe as
active once `recipe` / `recipe_src` / `recipe_ovr` match what it sent.

### 4.7 Don't report a configured inversion as a fault
`POLARITY_INVERTED` is currently entered when `inv_rx` is configured and activity is seen, and
`polarity_reversed` mirrors `is_polarity_inverted()`. With recipes, inverted lines are intended. Base
`POLARITY_INVERTED` / `polarity_reversed` on break-detects only. Otherwise an inverted recipe always shows
"Data lines are swapped" and HA's post-apply check reports "Didn't work".

### 4.8 Later: make format overrides stick (`UART_FORMAT`)
`UartSandbox` re-applies only the inversion mask after a driver re-initialises the UART
(`__wrap_uart_set_pin`). Baud / parity / stop overrides would be lost when e.g. CN105's
`force_low_level_uart_reinit()` calls `uart_param_config`. To support them:
- Rewrite `uart_config` in `__wrap_uart_param_config` (and the baud in `__wrap_uart_set_baudrate`) for the HVAC
  UART when those override bits are set.
- Only then set `recipe_caps` bit1.

### 4.9 `poll_ms`
It's stored in the record but nothing reads it. Keep it in the record for compatibility, but it isn't part of
recipes or the HA contract.

### 4.10 Suggested firmware tests
- Base seeding: no record → effective = compiled YAML profile (2400 8E1 on Mitsubishi).
- `apply_hvac_recipe` inversion-only on Mitsubishi → 2400 8E1 kept, inversion set, `recipe_ovr` = 0b11000.
- Reboot → same effective profile. Brand-tag mismatch → record ignored. v1 record → inversion only.
- `reset_hvac_config` → base applied live and `recipe_src = "compiled"`.
- Inverted recipe + healthy bus → `bus_status = synced`, `polarity_reversed = false`.
- Invalid field → whole call rejected, record unchanged.

## 5. Home Assistant side (implemented)

| Piece | Where |
| :--- | :--- |
| Catalog models `UartProfile`, `HvacRecipe`, parsing/validation | `net/github/models.py` |
| Pure domain: caps, telemetry decode, model matching, payload, confirmation | `core/hvac_recipes.py` |
| `RecipeState` FSM (`idle → applying → awaiting_ac → completed / failed`) | `core/node_recipe.py` |
| Node block `recipe` + catalog `uart` / `recipes` | `core/node_serializer.py`, `core/node_health.py` |
| WS `linkerlabs/node/apply_recipe` `{entry_id, recipe_id \| custom}` | `websocket/handlers/recipes.py` |
| WS `linkerlabs/node/revert_recipe`, `linkerlabs/node/use_default_recipe` | same |
| Brand switch erases the stored recipe before streaming OTA (restart if aborted) | `core/node_ota.py` |
| Panel: Overview "Connection" row, Connection settings dialog, Diagnostics fields | `frontend/src/features/devices/` |

Apply flow:
1. Validate against the catalog and capabilities.
2. Call `apply_hvac_recipe`, or `reset_hvac_config` for Standard.
3. Poll the bus slice until the board reports the requested recipe.
4. Wait at least `RECIPE_SETTLE_SEC` (8 s), then take the bus verdict, giving up after `AC_RESPONSE_TIMEOUT_SEC` (45 s).
5. Report the result as `ac_response` `"ok"` or `"none"`.

The previous active recipe is kept in memory, so "Go back" can re-apply it.

Removed: the `node/set_hvac_polarity` and `node/reset_hvac_config` WS commands, and the Settings dialog's
RX/TX checkboxes. The checkboxes wrote `false/false` on every save, and on current firmware that also
persisted 9600 8N1 (4.1).
