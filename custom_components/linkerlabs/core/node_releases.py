"""Node Release and Firmware Catalog Manager for OpenHVAC."""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any

from ..const import CHANNEL_PRERELEASE
from .node_health import (
    TrackState,
    UpdateInfo,
    resolve_target_release,
    resolve_track_state,
    resolve_update,
)

if TYPE_CHECKING:
    from ..net.github.models import ChannelRelease, ChannelsCatalog
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class NodeReleaseManager:
    """Manages firmware release discovery, channel resolution, and catalog metadata for a node."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        """Initialize the release manager for a controller node."""
        self.node = node
        self.available_releases: list[str] = []
        # A board whose brand is not known yet has no brand to offer: `[None]` broke the options form in Home Assistant
        self.available_brands: list[str] = [node.brand] if node.brand else []
        self.available_brand_descriptors: list[dict[str, Any]] = []
        self.brand_available_versions: dict[str, list[str]] = {}
        self.latest_version: str = node.installed_version
        self.latest_stable_version: str | None = None
        self.latest_release_info: dict[str, Any] | None = None
        self.target_firmware_version: str | None = None
        self.catalog: ChannelsCatalog | None = None

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch available releases and brand metadata using channels.json catalog."""
        catalog = await self.node.github_manager.async_get_channels(force_refresh=force_refresh)
        if catalog and catalog.brands:
            self.catalog = catalog
            # Strict Catalog Ingestion: only surface brands that have compiled releases published on Git
            valid_brands = [
                b
                for b in catalog.brands.values()
                if b.stable is not None or b.prerelease is not None or len(b.history) > 0
            ]
            valid_keys = {b.brand for b in valid_brands}

            # Ensure current node brand is represented so installed engine identity is never orphaned
            if self.node.brand and self.node.brand not in valid_keys:
                current_desc = catalog.brands.get(self.node.brand)
                if current_desc:
                    valid_brands.insert(0, current_desc)
                    valid_keys.add(self.node.brand)

            self.available_brands = (
                [b.brand for b in valid_brands] if valid_brands else ([self.node.brand] if self.node.brand else [])
            )
            self.available_brand_descriptors = [
                {"key": b.brand, "label": b.label, "port": b.protocol_port}
                for b in valid_brands
            ]

            # Populate brand_available_versions mapping strictly from history / releases (zero cross-brand leakage)
            brand_map: dict[str, list[str]] = {}
            for b_key, b_val in catalog.brands.items():
                vers = [h.version for h in b_val.history]
                if not vers:
                    for rel in (b_val.stable, b_val.prerelease):
                        if rel and rel.version not in vers:
                            vers.append(rel.version)
                brand_map[b_key] = vers
            self.brand_available_versions = brand_map

            brand_data = catalog.brands.get(self.node.brand)
            if brand_data:
                # 15-version sliding window from history
                self.available_releases = [h.version for h in brand_data.history]
                stable_rel = brand_data.stable
                pre_rel = brand_data.prerelease

                if not self.available_releases:
                    for rel in (stable_rel, pre_rel):
                        if rel and rel.version not in self.available_releases:
                            self.available_releases.append(rel.version)

                self.latest_stable_version = stable_rel.version if stable_rel else None

                # Track-strict target: never silently crosses from stable to early access.
                target_rel = resolve_target_release(brand_data, self.node.effective_release_channel)

                if target_rel:
                    self.latest_version = target_rel.version
                    self.latest_release_info = {
                        "tag": target_rel.tag,
                        "version": target_rel.version,
                        "brand": brand_data.brand,
                        "is_prerelease": target_rel.channel == CHANNEL_PRERELEASE,
                        "prerelease_stage": (
                            "rc"
                            if "-rc" in target_rel.version
                            else ("beta" if "-beta" in target_rel.version else "pre")
                        ),
                        "scope": "brand",
                        "name": f"{brand_data.brand_name} {target_rel.version}",
                        "ota_url": target_rel.ota_url,
                        "sha256": target_rel.sha256,
                    }
                else:
                    self.latest_version = self.node.installed_version

            if self.available_releases and not self.target_firmware_version:
                self.target_firmware_version = self.available_releases[0]

            if self.node.target_brand not in self.available_brands and self.available_brands:
                self.node.target_brand = (
                    self.node.brand if self.node.brand in self.available_brands else self.available_brands[0]
                )

        self.node.async_notify_listeners()
        if self.node.hub:
            self.node.hub.async_dispatch("node_updated", {"node": self.node.to_dict()})

    # ------------------------------------------------------------------
    # Track / update resolution (consumed by the serializer and OTA engine)
    # ------------------------------------------------------------------

    def resolve_brand_target(self, brand: str | None, channel: str | None = None) -> ChannelRelease | None:
        """Resolve the release a given brand should install on the device's (or given) track."""
        if not self.catalog or not brand:
            return None
        return resolve_target_release(
            self.catalog.brands.get(brand), channel or self.node.effective_release_channel
        )

    @property
    def track_state(self) -> TrackState:
        """Return whether the device's current brand has a release on its effective track."""
        brand = self.catalog.brands.get(self.node.brand) if self.catalog and self.node.brand else None
        return resolve_track_state(brand, self.node.effective_release_channel)

    @property
    def update_info(self) -> UpdateInfo:
        """Return update availability for the installed brand on the effective track."""
        channel = self.node.effective_release_channel
        brand = self.catalog.brands.get(self.node.brand) if self.catalog and self.node.brand else None
        return resolve_update(
            self.node.installed_version,
            self.resolve_brand_target(self.node.brand, channel),
            channel,
            brand.history if brand else (),
        )
