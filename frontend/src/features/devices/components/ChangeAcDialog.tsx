import * as React from "react";
import { cn } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { AirConditioner, AlertTriangle, Check, CheckCircle2, Info } from "@/components/ui/icons";
import type { CatalogBrand, CatalogRelease, FleetNode, ReleaseChannel } from "@/features/fleet";
import { TRACK_LABEL, brandSwitchNotes, failureView } from "../copy";
import { OtaSteps } from "./OtaSteps";

type Step = "pick" | "confirm" | "installing" | "result";

interface Plan {
  brand: CatalogBrand;
  channel: ReleaseChannel;
  release: CatalogRelease;
  /** True when the device has to opt into early access to install this brand. */
  needsEarlyAccess: boolean;
}

/** Resolve what installing `brand` on this device means, using the backend's per-track targets. */
function planFor(brand: CatalogBrand, node: FleetNode): Plan | null {
  const track: ReleaseChannel = node.track ?? "stable";
  const onTrack = brand.targets?.[track];
  if (onTrack) return { brand, channel: track, release: onTrack, needsEarlyAccess: false };
  const early = brand.targets?.prerelease;
  if (early) return { brand, channel: "prerelease", release: early, needsEarlyAccess: true };
  return null;
}

/**
 * The core flow of a universal adapter: pick the AC → confirm the port → install →
 * confirm the AC actually answers. Also used for first-time setup.
 */
export const ChangeAcDialog: React.FC<{ nodeId: string; onClose: () => void }> = ({ nodeId, onClose }) => {
  const node = useNode(nodeId);
  const catalog = useOpenHVACStore((s) => s.catalog);
  const flashNode = useOpenHVACStore((s) => s.flashNode);
  const setNodeChannel = useOpenHVACStore((s) => s.setNodeChannel);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const storeError = useOpenHVACStore((s) => s.errors[nodeId]);

  const [step, setStep] = React.useState<Step>("pick");
  const [plan, setPlan] = React.useState<Plan | null>(null);
  const [acceptEarly, setAcceptEarly] = React.useState(false);
  const [previous, setPrevious] = React.useState<{ brand: string | null; plan: Plan | null }>({
    brand: null,
    plan: null,
  });
  const sawProgress = React.useRef(false);
  const startState = React.useRef<string | undefined>(undefined);

  // Watch the install through to its end via live node state. A terminal state left over
  // from an earlier install (startState) must not end this one.
  React.useEffect(() => {
    if (step !== "installing" || !node) return;
    if (node.ota_in_progress) {
      sawProgress.current = true;
      return;
    }
    const terminal = node.ota_state === "completed" || node.ota_state === "failed";
    if (sawProgress.current || (terminal && node.ota_state !== startState.current)) {
      setStep("result");
    }
  }, [step, node?.ota_in_progress, node?.ota_state, node]);

  if (!node) return null;

  const brands = catalog?.brands ?? [];
  const isSetup = !node.brand;

  const install = async (p: Plan) => {
    setPrevious({
      brand: node.brand,
      plan: node.brand ? planForKey(node.brand) : null,
    });
    sawProgress.current = false;
    startState.current = node.ota_state;
    setStep("installing");
    if (p.needsEarlyAccess) {
      await setNodeChannel(node, "prerelease");
    }
    const ok = await flashNode(node, p.brand.key, p.release.version);
    if (!ok) setStep("result");
  };

  const planForKey = (key: string) => {
    const b = brands.find((x) => x.key === key);
    return b ? planFor(b, node) : null;
  };

  const currentBrand = brands.find((b) => b.key === node.brand);
  const prevFw = node.previous_firmware;
  const failed = node.ota_state === "failed" || (!!storeError && step === "result");
  const acOk = node.ac_response === "ok";

  let body: React.ReactNode;
  let footer: React.ReactNode;

  if (step === "pick") {
    body = (
      <div className="space-y-3">
        <p className="text-sm text-ha-muted">
          Choose the brand of the indoor unit this adapter is plugged into. The adapter will install the
          matching firmware over your network.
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
                    disabled={!p || current}
                    onClick={() => {
                      if (!p) return;
                      setPlan(p);
                      setAcceptEarly(false);
                      setStep("confirm");
                    }}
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
                    <span className="block text-sm text-ha-muted">Uses the {b.protocol_port} port</span>
                    {p?.needsEarlyAccess && !current && (
                      <span className="block text-xs text-info mt-1">Early access only</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
    footer = (
      <Button variant="ghost" onClick={onClose}>
        Cancel
      </Button>
    );
  } else if (step === "confirm" && plan) {
    const blocked = plan.needsEarlyAccess && !acceptEarly;
    body = (
      <div className="space-y-4">
        <div className="flex gap-3 rounded-lg bg-ha-card-subtle/60 p-3">
          <AirConditioner className="h-6 w-6 shrink-0 text-ha-primary" />
          <p className="text-sm">
            Plug the adapter into the <strong>{plan.brand.protocol_port}</strong> port on your{" "}
            <strong>{plan.brand.brand_name}</strong> indoor unit, then install.
          </p>
        </div>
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
        {brandSwitchNotes(
          { key: node.brand, name: currentBrand?.brand_name ?? null },
          plan.brand,
          node.recipe?.active?.source === "nvs"
        ).map((note) => (
          <p key={note} className="flex gap-2 text-sm text-ha-muted">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-info" />
            {note}
          </p>
        ))}
        {plan.needsEarlyAccess && (
          <label className="flex gap-3 items-start rounded-lg border border-ha-border p-3 cursor-pointer">
            <input
              type="checkbox"
              className="mt-1 accent-[var(--ha-primary)]"
              checked={acceptEarly}
              onChange={(e) => setAcceptEarly((e.currentTarget as HTMLInputElement).checked)}
            />
            <span className="text-sm">
              <span className="font-medium">Use Early access for this adapter</span>
              <span className="block text-ha-muted">
                {plan.brand.brand_name} has no stable release yet. Early access firmware is tested, but may
                have rough edges. You can switch back to Stable later.
              </span>
            </span>
          </label>
        )}
      </div>
    );
    footer = (
      <>
        <Button variant="ghost" onClick={() => setStep("pick")}>
          Back
        </Button>
        <Button disabled={blocked} onClick={() => install(plan)}>
          Install {plan.brand.brand_name} firmware
        </Button>
      </>
    );
  } else if (step === "installing") {
    body = (
      <div className="space-y-4">
        <p className="text-sm text-ha-muted">
          Installing {plan?.brand.brand_name} firmware. Keep the indoor unit powered. You can close this window;
          progress also shows on the adapter's card.
        </p>
        <OtaSteps state={node.ota_state} progress={node.ota_progress} probationS={node.trial_remaining_s} extended={node.trial_extended} />
      </div>
    );
    footer = (
      <Button variant="ghost" onClick={onClose}>
        Close
      </Button>
    );
  } else {
    const prevPlan = previous.plan;
    if (failed) {
      body = (
        <div className="flex gap-3">
          <AlertTriangle className="h-6 w-6 shrink-0 text-fault" />
          <div className="space-y-1">
            <p className="text-sm font-medium">The installation didn't finish</p>
            <p className="text-sm text-ha-muted">
              {storeError || (node.failures.ota ? failureView(node.failures.ota).hint : "The adapter kept its previous firmware.")}{" "}
              Your adapter is still usable.
            </p>
          </div>
        </div>
      );
      footer = (
        <>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          {plan && <Button onClick={() => install(plan)}>Try again</Button>}
        </>
      );
    } else if (acOk) {
      body = (
        <div className="flex gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-ok" />
          <div className="space-y-1">
            <p className="text-sm font-medium">Talking to your AC</p>
            <p className="text-sm text-ha-muted">
              {plan?.brand.brand_name} firmware {plan?.release.version} is installed and your indoor unit is
              answering.
            </p>
          </div>
        </div>
      );
      footer = <Button onClick={onClose}>Done</Button>;
    } else {
      body = (
        <div className="space-y-3">
          <div className="flex gap-3">
            <Info className="h-6 w-6 shrink-0 text-warn" />
            <div className="space-y-1">
              <p className="text-sm font-medium">Installed, but your AC isn't answering yet</p>
              <p className="text-sm text-ha-muted">
                The firmware installed correctly. Check that the adapter is plugged into the{" "}
                {plan?.brand.protocol_port} port and the indoor unit is powered. If your AC is a different
                brand, pick another one.
              </p>
            </div>
          </div>
        </div>
      );
      footer = (
        <>
          {prevPlan && previous.brand !== plan?.brand.key && (
            // The old firmware is still in the other slot: switching back needs no download.
            <Button
              variant="ghost"
              onClick={() =>
                prevFw?.can_revert && prevFw.brand === previous.brand
                  ? setActiveModal("rollback", node)
                  : install(prevPlan)
              }
            >
              Switch back to {prevPlan.brand.brand_name}
            </Button>
          )}
          <Button variant="outline" onClick={() => setStep("pick")}>
            Try another brand
          </Button>
          <Button onClick={onClose}>Done</Button>
        </>
      );
    }
  }

  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={step === "result" && acOk && !failed ? <Check className="h-5 w-5" /> : <AirConditioner className="h-5 w-5" />}
      title={isSetup ? `Set up ${node.name}` : `Change AC for ${node.name}`}
      subtitle={step === "pick" ? "Which AC is this adapter connected to?" : undefined}
      footer={<div className="flex flex-wrap justify-end gap-2 w-full">{footer}</div>}
    >
      <div className="py-2">{body}</div>
    </OpenModal>
  );
};
