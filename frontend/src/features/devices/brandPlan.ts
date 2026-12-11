import type { CatalogBrand, CatalogRelease, FleetNode, ReleaseChannel } from "@/features/fleet";

/** What installing one brand on one adapter means. */
export interface Plan {
  brand: CatalogBrand;
  channel: ReleaseChannel;
  release: CatalogRelease;
  /** True when the device has to opt into early access to install this brand. */
  needsEarlyAccess: boolean;
}

/** Resolve what installing `brand` on this device means, using the backend's per-track targets. */
export function planFor(brand: CatalogBrand, node: Pick<FleetNode, "track">): Plan | null {
  const track: ReleaseChannel = node.track ?? "stable";
  const onTrack = brand.targets?.[track];
  if (onTrack) return { brand, channel: track, release: onTrack, needsEarlyAccess: false };
  const early = brand.targets?.prerelease;
  if (early) return { brand, channel: "prerelease", release: early, needsEarlyAccess: true };
  return null;
}
