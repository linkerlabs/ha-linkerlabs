import * as React from "react";
import { cn } from "@/core/utils";
import type { CatalogBrand, FleetNode } from "@/features/fleet";
import { needsRs485, planFor, type Plan } from "../../brandPlan";

interface BrandPickerProps {
  node: FleetNode;
  brands: CatalogBrand[];
  /** The running brand can be chosen too (first-time setup keeps it without installing anything). */
  allowCurrent?: boolean;
  onPick: (plan: Plan) => void;
}

/** "Which AC is this adapter connected to?": one card per published brand. Shared by Change AC and the setup. */
export const BrandPicker: React.FC<BrandPickerProps> = ({ node, brands, allowCurrent = false, onPick }) => (
  <div className="space-y-3">
    <p className="text-sm text-ha-muted">
      Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the matching
      firmware over your network.
    </p>
    {brands.length === 0 ? (
      <p className="text-sm text-ha-muted py-6 text-center">
        The firmware list hasn't loaded yet. Check your internet connection and try again.
      </p>
    ) : (
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {brands.map((b) => {
          const p = planFor(b, node);
          const current = b.key === node.brand;
          return (
            <li key={b.key}>
              <button
                type="button"
                disabled={!p || (current && !allowCurrent)}
                onClick={() => p && onPick(p)}
                className={cn(
                  "w-full text-left rounded-lg border px-3 py-3 transition-colors",
                  "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
                  "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default",
                  current && "border-ha-primary"
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{b.brand_name}</span>
                  {current && <span className="text-xs text-ha-primary">Current</span>}
                </span>
                {p?.needsEarlyAccess && !current && (
                  <span className="block text-xs text-info mt-1">Early access only</span>
                )}
                {needsRs485(b) && (
                  <span className="block text-xs text-warn mt-1">Experimental: needs an RS485 transceiver</span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    )}
  </div>
);
