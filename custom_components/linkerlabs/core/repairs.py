"""Repairs and Issue Registry facade for LinkerLabs OpenHVAC.

Provides a centralized, maintenance-free, and type-safe interface for managing
Home Assistant Repairs (issue_registry). All issues are scoped to the node's physical
hardware MAC, deep-linked to the LinkerLabs Fleet Hub panel, and automatically
cleared upon resolution, re-flash, or device removal.
"""

from __future__ import annotations

from enum import StrEnum
import logging
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.issue_registry import (
    IssueSeverity,
    async_create_issue,
    async_delete_issue,
)

from ..const import DOMAIN, URL_PANEL_NAVIGATE
from .mac import clean_mac

_LOGGER = logging.getLogger(__name__)


class OpenHVACIssue(StrEnum):
    """Authoritative issue types managed by LinkerLabs OpenHVAC."""

    OTA_ROLLBACK = "ota_rollback"
    SAFE_RECOVERY = "safe_recovery"
    HARDWARE_PROFILE_MISMATCH = "hardware_profile_mismatch"
    POWER_SUPPLY_FAULT = "power_supply_fault"
    BUS_DISCONNECTED = "bus_disconnected"
    FIRMWARE_FLOOR_VIOLATION = "firmware_floor_violation"


def _format_issue_id(issue_type: OpenHVACIssue | str, mac_val: str) -> str:
    """Generate canonical issue identifier scoped to the physical hardware MAC."""
    clean = clean_mac(mac_val)
    return f"{issue_type}_{clean}"


def async_raise_node_issue(
    hass: HomeAssistant,
    mac_or_node: Any,
    issue_type: OpenHVACIssue | str,
    *,
    severity: IssueSeverity = IssueSeverity.WARNING,
    placeholders: dict[str, str] | None = None,
    learn_more_url: str | None = URL_PANEL_NAVIGATE,
) -> None:
    """Raise a typed issue in the Home Assistant Repairs dashboard.

    Maintenance-free guarantees:
    - Scopes issue_id deterministically to the node's silicon MAC ({type}_{clean_mac}).
    - Automatically links to the LinkerLabs Fleet Hub panel.
    """
    mac_val = getattr(mac_or_node, "clean_mac", None) or getattr(mac_or_node, "mac", None) or str(mac_or_node)
    issue_id = _format_issue_id(issue_type, mac_val)

    try:
        async_create_issue(
            hass=hass,
            domain=DOMAIN,
            issue_id=issue_id,
            is_fixable=False,
            severity=severity,
            translation_key=str(issue_type),
            translation_placeholders=placeholders or {},
            learn_more_url=learn_more_url,
        )
        _LOGGER.info("Repairs: Registered issue '%s' for node %s", issue_type, mac_val)
    except Exception as err:
        _LOGGER.warning("Repairs: Could not create issue '%s': %s", issue_id, err)


def async_clear_node_issue(
    hass: HomeAssistant,
    mac_or_node: Any,
    issue_type: OpenHVACIssue | str,
) -> None:
    """Clear an issue from the Repairs dashboard upon resolution."""
    mac_val = getattr(mac_or_node, "clean_mac", None) or getattr(mac_or_node, "mac", None) or str(mac_or_node)
    issue_id = _format_issue_id(issue_type, mac_val)

    try:
        async_delete_issue(hass=hass, domain=DOMAIN, issue_id=issue_id)
        _LOGGER.debug("Repairs: Cleared issue '%s' for node %s", issue_type, mac_val)
    except Exception as err:
        _LOGGER.warning("Repairs: Could not delete issue '%s': %s", issue_id, err)


def async_clear_all_node_issues(
    hass: HomeAssistant,
    mac_or_node: Any,
) -> None:
    """Clear all possible OpenHVAC issues when a node is removed or unpaired."""
    for issue_type in OpenHVACIssue:
        async_clear_node_issue(hass, mac_or_node, issue_type)
