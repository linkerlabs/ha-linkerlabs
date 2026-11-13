"""GitHub Release Catalog and Firmware Resolution Package."""

from .models import (
    BrandDescriptor,
    ReleaseDescriptor,
    ResolvedFirmware,
    normalize_brand,
    normalize_version,
    parse_release_tag,
    semver_sort_key,
)
from .api import GitHubApiClient
from .downloader import FirmwareDownloader

__all__ = [
    "BrandDescriptor",
    "ReleaseDescriptor",
    "ResolvedFirmware",
    "normalize_brand",
    "normalize_version",
    "parse_release_tag",
    "semver_sort_key",
    "GitHubApiClient",
    "FirmwareDownloader",
]
