"""Authenticated HTTP View for streaming and validating manual OTA binary uploads."""

from __future__ import annotations

import logging
from typing import Any

from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from ..const import MAX_OTA_BINARY_SIZE_BYTES
from ..core.hub import OpenHVACFleetHub

_LOGGER = logging.getLogger(__name__)


class OpenHVACManualOtaUploadView(HomeAssistantView):
    """View to handle authenticated manual OTA firmware binary uploads."""

    url = "/api/linkerlabs/ota_upload"
    name = "api:linkerlabs:ota_upload"
    requires_auth = True

    def __init__(self, hub: OpenHVACFleetHub) -> None:
        """Initialize the upload view."""
        self.hub = hub

    async def post(self, request: web.Request) -> web.Response:
        """Handle incoming binary upload."""
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin access required", status_code=403, message_code="unauthorized")

        content_length = request.content_length
        if content_length is not None and content_length > MAX_OTA_BINARY_SIZE_BYTES:
            return self.json_message(
                f"Binary size ({content_length:,} bytes) exceeds maximum partition limit ({MAX_OTA_BINARY_SIZE_BYTES:,} bytes)",
                status_code=400,
                message_code="file_too_large",
            )

        binary_data = bytearray()
        content_type = request.content_type.lower()
        filename: str | None = None

        try:
            if "multipart" in content_type:
                reader = await request.multipart()
                while True:
                    field = await reader.next()
                    if field is None:
                        break
                    if field.name == "file":
                        filename = getattr(field, "filename", None)
                        while True:
                            chunk = await field.read_chunk(size=65536)
                            if not chunk:
                                break
                            binary_data.extend(chunk)
                            if len(binary_data) > MAX_OTA_BINARY_SIZE_BYTES:
                                raise ValueError(
                                    f"File size exceeds maximum partition limit ({MAX_OTA_BINARY_SIZE_BYTES:,} bytes)"
                                )
            else:
                # Direct octet-stream upload
                filename = request.query.get("filename")
                async for chunk in request.content.iter_chunked(65536):
                    binary_data.extend(chunk)
                    if len(binary_data) > MAX_OTA_BINARY_SIZE_BYTES:
                        raise ValueError(
                            f"File size exceeds maximum partition limit ({MAX_OTA_BINARY_SIZE_BYTES:,} bytes)"
                        )

            if not binary_data:
                return self.json_message(
                    "No binary data received",
                    status_code=400,
                    message_code="empty_file",
                )

            # Stage and validate via ManualOtaManager
            staged_info = await self.hub.manual_ota.async_stage_binary(bytes(binary_data), filename=filename)

            return self.json(
                {
                    "success": True,
                    "staging_id": staged_info.staging_id,
                    "metadata": staged_info.to_dict(),
                }
            )

        except ValueError as err:
            _LOGGER.warning("Manual OTA upload rejected: %s", err)
            return self.json_message(
                str(err),
                status_code=400,
                message_code="validation_failed",
            )
        except Exception as err:
            _LOGGER.error("Unexpected error processing manual OTA upload: %s", err, exc_info=True)
            return self.json_message(
                "Internal server error; see the Home Assistant log for details",
                status_code=500,
                message_code="server_error",
            )
