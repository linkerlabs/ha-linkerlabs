"""Hardware identity reconciliation and persistence for one OpenHVAC node.

The node's identity fields (`brand`, `model`, `board_rev`, `installed_version`, `active_slot`) live
on the controller. This module keeps them truthful: it reconciles them against what the board
reports in telemetry, and persists authoritative values to the config entry so they survive restarts.
"""

from __future__ import annotations

import logging
import re
from typing import TYPE_CHECKING, Any

from homeassistant.helpers import device_registry as dr

from ..const import (
    CONF_ACTIVE_SLOT,
    CONF_BOARD_REV,
    CONF_BRAND,
    CONF_FIRMWARE_VERSION,
    CONF_MODEL,
)
from ..net.github_client import normalize_version
from .helpers import async_canonicalize_openhvac_device_name, async_get_parent_device
from .mac import KNOWN_BRANDS

if TYPE_CHECKING:
    from .node import OpenHVACNodeController

_LOGGER = logging.getLogger(__name__)


def is_esphome_framework_version(ver: str | None) -> bool:
    """True if `ver` is an ESPHome framework release (e.g. 2024.x, 2026.x), not an OpenHVAC firmware version."""
    if not ver:
        return False
    return bool(re.match(r"^202\d\.\d+", ver.lstrip("v").strip()))


class NodeIdentitySync:
    """Reconciles and persists the identity fields of one node."""

    def __init__(self, node: OpenHVACNodeController) -> None:
        self.node = node

    # ------------------------------------------------------------------ reconcile

    def sync_from_telemetry(self, data: dict[str, Any]) -> None:
        """Adopt firmware version, slot, model, board revision and brand from board telemetry."""
        node = self.node
        device_updated = False

        fw_ver = data.get("firmware_version")
        if (
            fw_ver
            and str(fw_ver).strip()
            and str(fw_ver).strip() != "unknown"
            and not is_esphome_framework_version(str(fw_ver))
        ):
            norm_fw = normalize_version(str(fw_ver).strip())
            if norm_fw != node.installed_version:
                node.installed_version = norm_fw
                self.persist(firmware_version=norm_fw)
                device_updated = True

        slot = data.get("running_slot") or data.get("active_slot") or data.get("slot")
        if slot and str(slot).strip():
            norm_slot = str(slot).strip()
            if norm_slot != node.active_slot:
                node.active_slot = norm_slot
                self.persist(active_slot=norm_slot)

        b_name = data.get("board_name") or data.get("model")
        if b_name and str(b_name).strip():
            norm_model = str(b_name).strip().lower()
            if norm_model != node.model:
                node.model = norm_model
                device_updated = True

        b_rev = data.get("board_rev") or data.get("hw_rev")
        if b_rev and str(b_rev).strip():
            norm_rev = str(b_rev).replace("Rev ", "").strip()
            if norm_rev != node.board_rev:
                node.board_rev = norm_rev
                device_updated = True

        brand = data.get("brand")
        if brand and str(brand).strip().lower() in KNOWN_BRANDS:
            norm_brand = str(brand).strip().lower()
            if norm_brand != node.brand:
                node.brand = norm_brand
                self.persist(brand=norm_brand)
                self._reconcile_after_brand_change()
                parent = async_get_parent_device(node.hass, node.mac)
                if parent:
                    async_canonicalize_openhvac_device_name(node.hass, parent, node.mac, node.entry.entry_id)

        if device_updated:
            self._update_device_registry()

        self._raise_rollback_alert_if_reported(data)

    def _reconcile_after_brand_change(self) -> None:
        """The running brand changed (a brand switch, a revert or a manual flash): drop brand-bound state.

        The pending target brand and target version belonged to the old brand; the release catalog is
        re-resolved for the new one so available versions and update info follow the running firmware.
        """
        node = self.node
        node.target_brand = node.brand
        node.target_firmware_version = None
        node.hass.async_create_task(node.async_refresh_releases())

    def _update_device_registry(self) -> None:
        node = self.node
        try:
            dev_reg = dr.async_get(node.hass)
            dev = async_get_parent_device(node.hass, node.mac)
            if dev:
                dev_reg.async_update_device(
                    dev.id,
                    sw_version=node.installed_version,
                    hw_version=f"Rev {node.board_rev}" if node.board_rev else None,
                    model=node.clean_model,
                )
        except Exception as err:  # noqa: BLE001 - the registry update is cosmetic
            _LOGGER.debug("Could not update device registry for %s: %s", node.mac, err)

    def _raise_rollback_alert_if_reported(self, data: dict[str, Any]) -> None:
        """Track a rollback the board's telemetry reports, unless it is tracked already.

        `flash_status` stays `rolled_back` for the rest of that boot, so a refresh must not resurrect an alert
        dismissed during it. An alert dismissed in an earlier boot says nothing about this rollback.
        """
        node = self.node
        if data.get("flash_status") != "rolled_back" or node.has_rollback_alert:
            return
        # A slice carries no `boot_id`; the stored snapshot of an HA restart does.
        if node.rollback_alert and node.rollback_alert.get("boot_id") == (data.get("boot_id") or node.boot.boot_id):
            return
        node.hass.async_create_task(
            node.async_set_rollback_alert(
                reverted_slot=data.get("running_slot", "ota_0"),
                attempted_version=data.get("failed_ver", "unknown"),
                reason=data.get("fail_reason", "ota_rollback_triggered"),
            )
        )

    # ------------------------------------------------------------------ persist

    def persist(
        self,
        *,
        firmware_version: str | None = None,
        active_slot: str | None = None,
        brand: str | None = None,
        board_rev: str | None = None,
        model: str | None = None,
    ) -> bool:
        """Set the given identity fields on the node and persist them to the config entry data."""
        node = self.node
        if firmware_version is not None:
            node.installed_version = firmware_version
        if active_slot is not None:
            node.active_slot = active_slot
        if brand is not None:
            node.brand = brand
        if board_rev is not None:
            node.board_rev = board_rev
        if model is not None:
            node.model = model

        updates = {
            CONF_FIRMWARE_VERSION: firmware_version,
            CONF_ACTIVE_SLOT: active_slot,
            CONF_BRAND: brand,
            CONF_BOARD_REV: board_rev,
            CONF_MODEL: model,
        }
        try:
            new_data = dict(node.entry.data)
            changed = False
            for key, value in updates.items():
                if value is not None and new_data.get(key) != value:
                    new_data[key] = value
                    changed = True
            if changed:
                node.hass.config_entries.async_update_entry(node.entry, data=new_data)
                _LOGGER.debug(
                    "Persisted firmware state for %s: ver=%s, slot=%s, brand=%s, rev=%s, model=%s",
                    node.mac,
                    node.installed_version,
                    node.active_slot,
                    node.brand,
                    node.board_rev,
                    node.model,
                )
            return True
        except Exception as err:  # noqa: BLE001 - persistence failure must not break telemetry ingestion
            _LOGGER.debug("Failed to persist firmware state for %s: %s", node.mac, err)
            return False
