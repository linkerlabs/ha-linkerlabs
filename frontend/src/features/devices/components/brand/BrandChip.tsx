import React from "react";
import { Badge } from "@/components/ui/badge";
import type { FleetNode } from "@/features/fleet";

/** "hisense" -> "Hisense": the catalog's brand name when it has loaded, else the key with a capital. */
export function brandLabel(node: Pick<FleetNode, "brand" | "available_brand_descriptors">): string | null {
  if (!node.brand) return null;
  const listed = node.available_brand_descriptors?.find((d) => d.key === node.brand);
  // The catalog label can carry the protocol ("Hisense (UART (Druidblack))"): the chip shows the brand only.
  const name = listed?.label?.split(" (")[0].trim();
  if (name) return name;
  return node.brand.charAt(0).toUpperCase() + node.brand.slice(1);
}

/**
 * The AC brand next to a device's name. Plain text: a brand's logo is its owner's trademark, so the name stands for it
 * (see docs/CHECKPOINT.md, "brand logos").
 */
export const BrandChip: React.FC<{ node: Pick<FleetNode, "brand" | "available_brand_descriptors"> }> = ({ node }) => {
  const label = brandLabel(node);
  if (!label) return null;
  return (
    <Badge variant="brand" className="normal-case tracking-normal" title={`Air conditioner brand: ${label}`}>
      {label}
    </Badge>
  );
};
