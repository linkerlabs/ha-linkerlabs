import { formatCommitSha } from "@/core/utils";
import type { FleetNode, ReleaseChannel } from "@/features/fleet";

export interface BuildInfo {
  /**
   * official  = release build from a clean tree.
   * local     = built from a working tree with uncommitted changes (never "official", whatever the flag says).
   * community = the board says it is not an official build.
   * null      = not reported.
   */
  kind: "official" | "community" | "local" | null;
  /** Short commit (7 hex), without the dirty marker. */
  commit: string | null;
  /** The build was made from a working tree with uncommitted changes. */
  dirty: boolean;
}

export const BUILD_KIND_LABEL = { official: "Official", community: "Community", local: "Local build" } as const;

/**
 * What the firmware says about how it was built. Missing facts stay null (rendered as "\u2014").
 * A dirty tree can't be an official release, so `official_build: true` is not trusted when the commit
 * is dirty (the toolchain sets the flag even for --allow-dirty builds).
 */
export function buildInfo(node: FleetNode): BuildInfo {
  const t = node.advanced_telemetry ?? {};
  const raw = formatCommitSha(t.commit ?? t.git_commit);
  const dirty = Boolean(raw && raw.endsWith("-dirty"));
  const official = typeof t.official_build === "boolean" ? t.official_build : node.official_build;
  const community = typeof t.is_community === "boolean" ? t.is_community : node.is_community;
  const kind: BuildInfo["kind"] = dirty
    ? "local"
    : official === true
    ? "official"
    : official === false || community === true
    ? "community"
    : null;
  return { kind, commit: raw ? raw.replace(/-dirty$/, "") : null, dirty };
}

export const CHANNEL_LABEL: Record<ReleaseChannel, string> = { stable: "Stable", prerelease: "Early access" };

/** A version with a pre-release suffix (`0.1.0-alpha.6`, `1.0.0-rc.1`) came from the early-access channel. */
export function versionChannel(version: string | null | undefined): ReleaseChannel | null {
  const v = (version ?? "").trim().replace(/^v/i, "");
  if (!/^\d+\.\d+\.\d+/.test(v)) return null;
  return /^\d+\.\d+\.\d+-/.test(v) ? "prerelease" : "stable";
}

/**
 * What the RUNNING image is, for the version line: an official build says which channel it was
 * published on; a local or community build says so and never names a channel (it was not published on
 * one). The channel the adapter FOLLOWS for updates (`node.track`) is a setting, shown separately.
 */
export function runningBuildLabel(node: FleetNode): string | null {
  const { kind } = buildInfo(node);
  if (kind === "official") {
    const channel = versionChannel(node.installed_version);
    return channel ? CHANNEL_LABEL[channel] : null;
  }
  return kind ? BUILD_KIND_LABEL[kind] : null;
}
