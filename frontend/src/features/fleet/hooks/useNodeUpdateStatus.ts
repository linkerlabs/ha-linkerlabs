import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { isVersionOutdated } from "@/core/utils/formatters";

export interface NodeVersionLike {
  installed_version?: string | null;
  latest_version?: string | null;
}

export interface NodeUpdateStatus {
  hasUpdate: boolean;
  isRealUpdate: boolean;
  isMocked: boolean;
  targetVersion: string;
}

/**
 * Unified reactive hook for node firmware update status.
 * Seamlessly handles live SemVer comparison and Dev mock simulations.
 */
export function useNodeUpdateStatus(
  installedOrNode?: NodeVersionLike | string | null,
  latestVersionParam?: string | null
): NodeUpdateStatus {
  const mockAllUpdates = useOpenHVACStore((s) => s.mockAllUpdatesAvailable);

  const installed =
    typeof installedOrNode === "object" && installedOrNode !== null
      ? installedOrNode.installed_version
      : installedOrNode;

  const latest =
    typeof installedOrNode === "object" && installedOrNode !== null
      ? installedOrNode.latest_version
      : latestVersionParam;

  const isRealUpdate = isVersionOutdated(installed, latest);
  const isMocked = Boolean(__ENABLE_DEBUG_DRAWER__ && mockAllUpdates);
  const hasUpdate = isMocked || isRealUpdate;
  const targetVersion = isRealUpdate
    ? latest || ""
    : isMocked
    ? "v0.2.0-preview"
    : latest || "";

  return {
    hasUpdate,
    isRealUpdate,
    isMocked,
    targetVersion,
  };
}

/**
 * Pure helper function to determine if a node has a firmware update available.
 */
export function isNodeOutdated(
  installedOrNode?: NodeVersionLike | string | null,
  latestVersionParam?: string | null,
  mockAll?: boolean
): boolean {
  if (__ENABLE_DEBUG_DRAWER__ && mockAll) return true;

  const installed =
    typeof installedOrNode === "object" && installedOrNode !== null
      ? installedOrNode.installed_version
      : installedOrNode;

  const latest =
    typeof installedOrNode === "object" && installedOrNode !== null
      ? installedOrNode.latest_version
      : latestVersionParam;

  return isVersionOutdated(installed, latest);
}
