import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { AirConditioner, AlertTriangle, Check, CheckCircle2, Info } from "@/components/ui/icons";
import { failureView } from "../copy";
import { planFor, type Plan } from "../brandPlan";
import { useInstallWatch } from "../hooks/useInstallWatch";
import { BrandConfirm } from "./brand/BrandConfirm";
import { BrandPicker } from "./brand/BrandPicker";
import { CompatibilityLink } from "./brand/CompatibilityLink";
import { OtaSteps } from "./OtaSteps";

type Step = "pick" | "confirm" | "installing" | "result";

/**
 * The core flow of a universal adapter: pick the AC → confirm the port → install →
 * confirm the AC actually answers. First-time setup has its own dialog (`features/setup`) built from the same pieces.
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
  const beginWatch = useInstallWatch(node, step === "installing", () => setStep("result"));

  if (!node) return null;

  const brands = catalog?.brands ?? [];
  const isSetup = !node.brand;

  const install = async (p: Plan) => {
    setPrevious({
      brand: node.brand,
      plan: node.brand ? planForKey(node.brand) : null,
    });
    beginWatch();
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
      <BrandPicker
        node={node}
        brands={brands}
        onPick={(p) => {
          setPlan(p);
          setAcceptEarly(false);
          setStep("confirm");
        }}
      />
    );
    footer = (
      <Button variant="ghost" onClick={onClose}>
        Cancel
      </Button>
    );
  } else if (step === "confirm" && plan) {
    const blocked = plan.needsEarlyAccess && !acceptEarly;
    body = (
      <BrandConfirm
        node={node}
        plan={plan}
        currentBrand={currentBrand}
        acceptEarly={acceptEarly}
        onAcceptEarly={setAcceptEarly}
      />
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
                The firmware installed correctly. Check that the adapter is plugged into the indoor unit and the unit
                is powered. If your AC is a different brand, pick another one. <CompatibilityLink />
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
