"""GitHub Release Catalog and Firmware Resolution Package."""

from .api import GitHubApiClient
from .downloader import FirmwareDownloader
from .models import (
    BrandDescriptor,
    ReleaseDescriptor,
    ResolvedFirmware,
    normalize_brand,
    normalize_version,
    parse_release_tag,
    semver_sort_key,
)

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
