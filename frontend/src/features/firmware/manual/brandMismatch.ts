import { brandLabel } from "@/features/devices/components/brand/BrandChip";
import type { FleetNode } from "@/features/fleet";

type BrandedNode = Pick<FleetNode, "brand" | "available_brand_descriptors">;

export interface BrandMismatch {
  /** Brand the file was built for, as shown to the user. */
  file: string;
  /** Brand the adapter runs now, as shown to the user. */
  adapter: string;
}

/**
 * The two brands when a firmware file is for another AC brand than the adapter runs, else null.
 * Silent when either brand is unknown: an image without a brand descriptor is inspected as "universal".
 */
export function brandMismatch(fileBrand: string, node: BrandedNode): BrandMismatch | null {
  const file = fileBrand.trim().toLowerCase();
  const adapter = (node.brand ?? "").trim().toLowerCase();
  const unknown = ["", "universal", "unknown"];
  if (unknown.includes(file) || unknown.includes(adapter) || file === adapter) return null;
  const label = (brand: string) => brandLabel({ ...node, brand }) ?? brand;
  return { file: label(file), adapter: label(adapter) };
}
