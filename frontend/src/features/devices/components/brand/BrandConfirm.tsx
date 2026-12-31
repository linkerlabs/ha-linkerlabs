import * as React from "react";
import { AirConditioner, Info } from "@/components/ui/icons";
import type { CatalogBrand, FleetNode } from "@/features/fleet";
import { TRACK_LABEL, brandSwitchNotes } from "../../copy";
import { needsRs485, type Plan } from "../../brandPlan";
import { CompatibilityLink } from "./CompatibilityLink";

interface BrandConfirmProps {
  node: FleetNode;
  plan: Plan;
  /** The brand the adapter runs now (for the switch notes). */
  currentBrand: CatalogBrand | undefined;
  /** False when the chosen brand is already installed: only the cable is confirmed, nothing is downloaded. */
  installs?: boolean;
  acceptEarly: boolean;
  onAcceptEarly: (accepted: boolean) => void;
}

/** "Plug the adapter into your unit": the confirmation before an install. Shared by Change AC and the setup. */
export const BrandConfirm: React.FC<BrandConfirmProps> = ({
  node,
  plan,
  currentBrand,
  installs = true,
  acceptEarly,
  onAcceptEarly,
}) => (
  <div className="space-y-4">
    <div className="flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3">
      <AirConditioner className="h-6 w-6 shrink-0 text-ha-primary" />
      <p className="text-sm">
        Plug the adapter into your <strong>{plan.brand.brand_name}</strong> indoor unit
        {installs ? ", then install" : ""}. <CompatibilityLink />
      </p>
    </div>
    {needsRs485(plan.brand) && (
      <div className="flex gap-3 rounded-lg border border-ha-border p-3">
        <Info className="h-5 w-5 shrink-0 mt-0.5 text-warn" />
        <p className="text-sm">
          <strong>{plan.brand.brand_name} is experimental.</strong> These units use RS485, so a UART adapter needs an
          external RS485 transceiver. Without one the unit will not answer.
        </p>
      </div>
    )}
    {installs && (
      <dl className="text-sm space-y-1">
        <div className="flex gap-2">
          <dt className="text-ha-muted w-24">Firmware</dt>
          <dd>
            {plan.release.version} · {TRACK_LABEL[plan.channel]}
          </dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-ha-muted w-24">Takes</dt>
          <dd>About 2 minutes. Keep the indoor unit powered.</dd>
        </div>
      </dl>
    )}
    {installs &&
      brandSwitchNotes(
        { key: node.brand, name: currentBrand?.brand_name ?? null },
        plan.brand,
        node.recipe?.active?.source === "nvs"
      ).map((note) => (
        <p key={note} className="flex gap-2 text-sm text-ha-muted">
          <Info className="h-4 w-4 shrink-0 mt-0.5 text-info" />
          {note}
        </p>
      ))}
    {installs && plan.needsEarlyAccess && (
      <label className="flex gap-3 items-start rounded-lg border border-ha-border p-3 cursor-pointer">
        <input
          type="checkbox"
          className="mt-1 accent-[var(--ha-primary)]"
          checked={acceptEarly}
          onChange={(e) => onAcceptEarly((e.currentTarget as HTMLInputElement).checked)}
        />
        <span className="text-sm">
          <span className="font-medium">Use Early access for this adapter</span>
          <span className="block text-ha-muted">
            {plan.brand.brand_name} has no stable release yet. Early access firmware is tested, but may have rough
            edges. You can switch back to Stable later.
          </span>
        </span>
      </label>
    )}
  </div>
);
