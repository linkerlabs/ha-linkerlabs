"""Non-blocking filesystem and JSON I/O helpers for LinkerLabs OpenHVAC."""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)


async def async_read_json_file(hass: HomeAssistant, path: Path) -> Any | None:
    """Read and decode JSON from file in executor thread without blocking event loop."""

    def _read() -> Any | None:
        if not path.is_file():
            return None
        return json.loads(path.read_text(encoding="utf-8"))

    try:
        return await hass.async_add_executor_job(_read)
    except Exception as err:
        _LOGGER.debug("Error reading JSON file %s: %s", path, err)
        return None


async def async_write_json_file(hass: HomeAssistant, path: Path, data: Any) -> None:
    """Encode JSON and write to file with parent directory creation in executor thread."""

    def _write() -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(data, indent=2), encoding="utf-8")

    await hass.async_add_executor_job(_write)


async def async_write_bytes_file(hass: HomeAssistant, path: Path, content: bytes) -> None:
    """Write binary content to file with parent directory creation in executor thread."""

    def _write() -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(content)

    await hass.async_add_executor_job(_write)
