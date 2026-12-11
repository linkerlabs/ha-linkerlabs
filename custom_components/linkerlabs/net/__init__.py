"""LinkerLabs OpenHVAC Network and Protocol Layer.

Pure asynchronous TCP socket and HTTP clients for firmware OTA streaming (port 3232),
real-time diagnostic streaming (port 8888), and GitHub Releases synchronization.
"""

from .github_client import GitHubReleaseManager, normalize_brand, normalize_version
from .ota_client import OpenHVACOTAClient
from .terminal import (
    OpenHVACTerminalManager,
    OpenHVACTerminalSession,
    classify_diagnostic_line,
)

__all__ = [
    "OpenHVACOTAClient",
    "OpenHVACTerminalManager",
    "OpenHVACTerminalSession",
    "GitHubReleaseManager",
    "classify_diagnostic_line",
    "normalize_brand",
    "normalize_version",
]
