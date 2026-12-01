"""Authenticated download of a finished support bundle (a signed, short-lived URL; see `websocket/handlers/support.py`)."""

from __future__ import annotations

from aiohttp import web
from homeassistant.components.http import HomeAssistantView

from ..core.hub import OpenHVACFleetHub


class OpenHVACSupportDownloadView(HomeAssistantView):
    """`GET /api/linkerlabs/support/{token}`: the zip, as an attachment, while the job still holds it."""

    url = "/api/linkerlabs/support/{token}"
    name = "api:linkerlabs:support_download"
    requires_auth = True

    def __init__(self, hub: OpenHVACFleetHub) -> None:
        self.hub = hub

    async def get(self, request: web.Request, token: str) -> web.Response:
        user = request.get("hass_user")
        if user is None or not user.is_admin:
            return self.json_message("Admin access required", status_code=403, message_code="unauthorized")

        job = self.hub.support.by_token(token) if self.hub.support else None
        if job is None or job.archive is None:
            return self.json_message("This file is no longer available; collect it again", status_code=404, message_code="gone")

        return web.Response(
            body=job.archive,
            content_type="application/zip",
            headers={
                "Content-Disposition": f'attachment; filename="{job.filename}"',
                "Cache-Control": "no-store",
            },
        )
