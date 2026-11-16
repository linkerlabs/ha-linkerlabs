"""Node Release and Firmware Catalog Manager for OpenHVAC."""

from __future__ import annotations

import logging
from typing import TYPE_CHECKING, Any

from ..const import CHANNEL_PRERELEASE, CONF_RELEASE_CHANNEL

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


class NodeReleaseManager:
    """Manages firmware release discovery, channel resolution, and catalog metadata for a node."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        """Initialize the release manager for a controller node."""
        self.node = node
        self.available_releases: list[str] = []
        self.available_brands: list[str] = [node.brand]
        self.available_brand_descriptors: list[dict[str, Any]] = []
        self.brand_available_versions: dict[str, list[str]] = {}
        self.latest_version: str = node.installed_version
        self.latest_stable_version: str | None = None
        self.latest_release_info: dict[str, Any] | None = None
        self.target_firmware_version: str | None = None

    async def async_refresh_releases(self, force_refresh: bool = False) -> None:
        """Fetch available releases and brand metadata using channels.json catalog."""
        catalog = await self.node.github_manager.async_get_channels(force_refresh=force_refresh)
        if catalog and catalog.brands:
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

            self.available_brands = [b.brand for b in valid_brands] if valid_brands else [self.node.brand]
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

                allow_beta = (
                    self.node.entry.options.get(CONF_RELEASE_CHANNEL) == CHANNEL_PRERELEASE
                    if hasattr(self.node, "entry") and self.node.entry and self.node.entry.options
                    else False
                )

                if allow_beta and pre_rel:
                    target_rel = pre_rel
                elif stable_rel:
                    target_rel = stable_rel
                elif pre_rel:
                    target_rel = pre_rel
                elif brand_data.history:
                    target_rel = brand_data.history[0]
                else:
                    target_rel = None

                if target_rel:
                    self.latest_version = target_rel.version
                    self.latest_release_info = {
                        "tag": target_rel.tag,
                        "version": target_rel.version,
                        "brand": brand_data.brand,
                        "is_prerelease": target_rel.channel == "prerelease",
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
