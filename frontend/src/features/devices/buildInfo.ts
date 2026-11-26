import { formatCommitSha } from "@/core/utils";
import type { FleetNode } from "@/features/fleet";

export interface BuildInfo {
  /** "official" = signed release build; "community" = anything else the board reports. null = unreported. */
  kind: "official" | "community" | null;
  /** Short commit (7 hex), without the dirty marker. */
  commit: string | null;
  /** The build was made from a working tree with uncommitted changes. */
  dirty: boolean;
}

/** What the firmware says about how it was built. Missing facts stay null (rendered as "—"). */
export function buildInfo(node: FleetNode): BuildInfo {
  const t = node.advanced_telemetry ?? {};
  const raw = formatCommitSha(t.commit ?? t.git_commit);
  const dirty = Boolean(raw && raw.endsWith("-dirty"));
  const official = typeof t.official_build === "boolean" ? t.official_build : node.official_build;
  const community = typeof t.is_community === "boolean" ? t.is_community : node.is_community;
  const kind = official === true ? "official" : official === false || community === true ? "community" : null;
  return { kind, commit: raw ? raw.replace(/-dirty$/, "") : null, dirty };
}
