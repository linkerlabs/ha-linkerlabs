#!/usr/bin/env python3
"""
Push a .ota.bin straight to a board on port 3232, with no Home Assistant in the loop.

For firmware tests that must not be influenced by HA (A5: OTA during a trial, rollback bench):
HA's own OTA state machine is not involved, so it never blocks or cancels anything. HA only
sees the board's events afterwards (seal, trial, firmware_changed).

Uses the integration's own OpenHVACOTAClient, loaded without importing Home Assistant.

A keyed board only takes an encrypted upload. The key (the ESPHome API key) comes from an environment variable, never
from the command line: OPENHVAC_OTA_NOISE_PSK, or the one named with --key-env. With a key the upload is encrypted or
fails; it never falls back to plain. `--plain` ignores the key on purpose (to check that a keyed board refuses it).
An encrypted push needs `aioesphomeapi` (46.0.0 or newer) in the Python that runs this script.

Usage:
    python scripts/push_ota.py <host> <file.ota.bin> [--port 3232] [--key-env NAME | --plain]
    python scripts/push_ota.py 192.168.3.150 C:/builds/openhvac-hisense-rev1_0-0.1.0.ota.bin
"""

from __future__ import annotations

import argparse
import asyncio
import importlib.util
import os
import sys
import time
import types
from pathlib import Path

PKG_DIR = Path(__file__).resolve().parent.parent / "custom_components" / "linkerlabs"
DEFAULT_KEY_ENV = "OPENHVAC_OTA_NOISE_PSK"


def _load_ota_client():
    """Load linkerlabs.failures and linkerlabs.net.ota_client without running the package __init__ (needs HA)."""
    if importlib.util.find_spec("homeassistant") is None:
        # failures.py only needs the UpdateFailed base class; a bench machine has no Home Assistant installed.
        for name in ("homeassistant", "homeassistant.helpers", "homeassistant.helpers.update_coordinator"):
            sys.modules[name] = types.ModuleType(name)
        sys.modules["homeassistant.helpers.update_coordinator"].UpdateFailed = type("UpdateFailed", (Exception,), {})
    for name, path in (("linkerlabs", PKG_DIR), ("linkerlabs.net", PKG_DIR / "net")):
        pkg = types.ModuleType(name)
        pkg.__path__ = [str(path)]
        sys.modules[name] = pkg
    for name, file in (
        ("linkerlabs.failures", PKG_DIR / "failures.py"),
        ("linkerlabs.net.noise_channel", PKG_DIR / "net" / "noise_channel.py"),
        ("linkerlabs.net.ota_client", PKG_DIR / "net" / "ota_client.py"),
    ):
        spec = importlib.util.spec_from_file_location(name, file)
        module = importlib.util.module_from_spec(spec)
        sys.modules[name] = module
        spec.loader.exec_module(module)
    return sys.modules["linkerlabs.net.ota_client"]


async def _push(host: str, path: Path, port: int, noise_psk: str | None) -> int:
    ota = _load_ota_client()
    client = ota.OpenHVACOTAClient(host, port=port)
    last = {"pct": -10.0}
    started = time.monotonic()

    def progress(pct: float) -> None:
        if pct - last["pct"] >= 10 or pct >= 100:
            last["pct"] = pct
            print(f"  {pct:5.1f} %  ({time.monotonic() - started:4.1f} s)", flush=True)

    print(f"Pushing {path.name} ({path.stat().st_size} bytes) to {host}:{port} ...", flush=True)
    try:
        await client.async_flash_binary(path, progress_callback=progress, noise_psk=noise_psk)
    except Exception as err:  # noqa: BLE001 - a bench tool: print the typed reason, exit non-zero
        code = getattr(err, "code", None)
        stage = getattr(err, "stage", None)
        print(f"FAILED: {type(err).__name__}: {err} (code={code}, stage={stage})", file=sys.stderr)
        return 1
    print(f"Transfer accepted in {time.monotonic() - started:.1f} s. The board reboots by itself.")
    return 0


def _key_from_environment(key_env: str | None, plain: bool) -> tuple[str | None, str | None]:
    """`(key, problem)`. No key and no problem means a plain push; a variable that was asked for must hold a key."""
    if plain:
        return None, None
    name = key_env or DEFAULT_KEY_ENV
    value = os.environ.get(name)
    if value is None and key_env is None:
        return None, None
    if not value:
        return None, f"environment variable {name} is missing or empty"
    return value, None


def main() -> int:
    parser = argparse.ArgumentParser(description="Push an .ota.bin to an OpenHVAC board (port 3232)")
    parser.add_argument("host", help="Board IP or hostname")
    parser.add_argument("file", type=Path, help="Path to the .ota.bin")
    parser.add_argument("--port", type=int, default=3232)
    how = parser.add_mutually_exclusive_group()
    how.add_argument("--key-env", metavar="NAME", help=f"environment variable holding the key (default {DEFAULT_KEY_ENV})")
    how.add_argument("--plain", action="store_true", help="push unencrypted even if a key is set")
    args = parser.parse_args()
    if not args.file.is_file():
        print(f"File not found: {args.file}", file=sys.stderr)
        return 2
    noise_psk, problem = _key_from_environment(args.key_env, args.plain)
    if problem:
        print(f"FAILED: ValueError: {problem} (code=None, stage=None)", file=sys.stderr)
        return 1  # not 2: that exit code means "file not found"
    return asyncio.run(_push(args.host, args.file, args.port, noise_psk))


if __name__ == "__main__":
    sys.exit(main())
