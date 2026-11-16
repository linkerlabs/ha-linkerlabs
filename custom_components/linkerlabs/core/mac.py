"""MAC address formatting, identification, and HVAC brand inference utilities."""

from __future__ import annotations

from ..const import DEFAULT_BRAND, DEFAULT_MAC_SUFFIX_LEN, SKU_PREFIX

KNOWN_BRANDS = ("daikin", "hisense", "midea", "panasonic", "mitsubishi")


def format_openhvac_serial(mac: str) -> str:
    """Return canonical hardware serial number (e.g. LL-OH10-A1B2C3)."""
    return f"{SKU_PREFIX}{mac_suffix(mac)}"


def format_openhvac_device_name(brand: str) -> str:
    """Return canonical Home Assistant device name (e.g. Mitsubishi - OpenHVAC)."""
    clean_brand = brand.title() if brand else "Mitsubishi"
    return f"{clean_brand} - OpenHVAC"


def clean_mac(raw: str) -> str:
    """Return lower-case alphanumeric MAC address without delimiters."""
    return str(raw or "").lower().replace(":", "").replace("-", "")


def format_mac_address(raw: str) -> str:
    """Return canonical colon-delimited lower-case MAC address."""
    cleaned = clean_mac(raw)
    if len(cleaned) >= 12 and all(c in "0123456789abcdef" for c in cleaned[:12]):
        return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))
    return str(raw or "")


def mac_suffix(raw: str, length: int = DEFAULT_MAC_SUFFIX_LEN) -> str:
    """Return uppercase trailing alphanumeric characters of a MAC address."""
    cleaned = clean_mac(raw)
    if len(cleaned) >= length:
        return cleaned[-length:].upper()
    return cleaned.upper() if cleaned else "DEV"


def infer_brand_from_text(text: str, default: str = DEFAULT_BRAND) -> str:
    """Deduce HVAC communication protocol/brand from device title, model, or metadata."""
    text_lower = str(text or "").lower()
    for brand in KNOWN_BRANDS:
        if brand in text_lower:
            return brand
    if "openhvac-" in text_lower:
        part = text_lower.split("openhvac-")[1].split(" ")[0].split("-")[0].strip()
        if part in KNOWN_BRANDS:
            return part
    return default
