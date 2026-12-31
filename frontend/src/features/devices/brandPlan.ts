import type { CatalogBrand, CatalogRelease, FleetNode, ReleaseChannel } from "@/features/fleet";

/** What installing one brand on one adapter means. */
export interface Plan {
  brand: CatalogBrand;
  channel: ReleaseChannel;
  release: CatalogRelease;
  /** True when the device has to opt into early access to install this brand. */
  needsEarlyAccess: boolean;
}

/** Experimental on today's UART adapter: the unit's port is RS485, so an external transceiver is needed. */
const RS485_BRANDS: ReadonlySet<string> = new Set(["hisense"]);

/** True for a brand that works only with an RS485 transceiver between the unit and a UART adapter. */
export const needsRs485 = (brand: Pick<CatalogBrand, "key">): boolean => RS485_BRANDS.has(brand.key);

/** Resolve what installing `brand` on this device means, using the backend's per-track targets. */
export function planFor(brand: CatalogBrand, node: Pick<FleetNode, "track">): Plan | null {
  const track: ReleaseChannel = node.track ?? "stable";
  const onTrack = brand.targets?.[track];
  if (onTrack) return { brand, channel: track, release: onTrack, needsEarlyAccess: false };
  const early = brand.targets?.prerelease;
  if (early) return { brand, channel: "prerelease", release: early, needsEarlyAccess: true };
  return null;
}
