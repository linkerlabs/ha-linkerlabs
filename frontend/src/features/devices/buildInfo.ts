import { formatCommitSha } from "@/core/utils";
import type { FleetNode } from "@/features/fleet";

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
