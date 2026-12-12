import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { AirConditioner, AlertTriangle, Check, CheckCircle2, Info, Loader2 } from "@/components/ui/icons";
import { BrandConfirm, BrandPicker, CompatibilityLink, OtaSteps, failureView, useInstallWatch, type Plan } from "@/features/devices";
import { acAnswering, effectiveStep, finishView, initialStep, type SetupStep } from "./model";

/**
 * First-time setup of an adapter: AC brand (and install when it differs) → the board is told the setup is done.
 * The same brand pieces as Change AC, without the "switch back" and "try another brand" extras. The setup is
 * completed by the integration as soon as a brand switch is committed; here the user only confirms the cable
 * (same brand) or waits.
 */
export function useSetupFlow(nodeId: string, onClose: () => void) {
  const node = useNode(nodeId);
  const catalog = useOpenHVACStore((s) => s.catalog);
  const flashNode = useOpenHVACStore((s) => s.flashNode);
  const setNodeChannel = useOpenHVACStore((s) => s.setNodeChannel);
  const completeSetup = useOpenHVACStore((s) => s.completeSetup);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const storeError = useOpenHVACStore((s) => s.errors[nodeId]);

  const [step, setStep] = React.useState<SetupStep | null>(null);
  const [plan, setPlan] = React.useState<Plan | null>(null);
  const [acceptEarly, setAcceptEarly] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const current = step ?? (node ? initialStep(node) : "pick");
  const beginWatch = useInstallWatch(node, current === "installing", () =>
    setStep(node?.ota_state === "failed" ? "install_failed" : "finishing")
  );

  if (!node) return null;

  const brands = catalog?.brands ?? [];
  const shown = effectiveStep(node, current);
  const keepsBrand = plan?.brand.key === node.brand;

  const finish = async () => {
    setError(null);
    setStep("finishing");
    setError(await completeSetup(node));
  };

  const install = async (p: Plan) => {
    setError(null);
    beginWatch();
    setStep("installing");
    if (p.needsEarlyAccess) await setNodeChannel(node, "prerelease");
    if (!(await flashNode(node, p.brand.key, p.release.version))) setStep("install_failed");
  };

  let body: React.ReactNode;
  let footer: React.ReactNode;

  if (shown === "pick") {
    body = (
      <BrandPicker
        node={node}
        brands={brands}
        allowCurrent
        onPick={(p) => {
          setPlan(p);
          setAcceptEarly(false);
          setStep("confirm");
        }}
      />
    );
    footer = (
      <Button variant="ghost" onClick={onClose}>
        Later
      </Button>
    );
  } else if (shown === "confirm" && plan) {
    body = (
      <div className="space-y-3">
        <BrandConfirm
          node={node}
          plan={plan}
          currentBrand={brands.find((b) => b.key === node.brand)}
          installs={!keepsBrand}
          acceptEarly={acceptEarly}
          onAcceptEarly={setAcceptEarly}
        />
        {error && <p className="text-sm text-fault">{error}</p>}
      </div>
    );
    footer = (
      <>
        <Button variant="ghost" onClick={() => setStep("pick")}>
          Back
        </Button>
        {keepsBrand ? (
          <Button onClick={finish}>Finish setup</Button>
        ) : (
          <Button disabled={plan.needsEarlyAccess && !acceptEarly} onClick={() => install(plan)}>
            Install {plan.brand.brand_name} firmware
          </Button>
        )}
      </>
    );
  } else if (shown === "installing") {
    body = (
      <div className="space-y-4">
        <p className="text-sm text-ha-muted">
          Installing the firmware for your AC. Keep the indoor unit powered. You can close this window; progress also
          shows on the adapter's card.
        </p>
        <OtaSteps state={node.ota_state} progress={node.ota_progress} probationS={node.trial_remaining_s} extended={node.trial_extended} />
      </div>
    );
    footer = (
      <Button variant="ghost" onClick={onClose}>
        Close
      </Button>
    );
  } else if (shown === "install_failed") {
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
        <Button onClick={() => (plan ? install(plan) : setStep("pick"))}>Try again</Button>
      </>
    );
  } else if (shown === "finishing") {
    const view = finishView(node);
    if (view === "failed") {
      body = (
        <div className="flex gap-3">
          <AlertTriangle className="h-6 w-6 shrink-0 text-fault" />
          <div className="space-y-1">
            <p className="text-sm font-medium">The setup didn't finish</p>
            <p className="text-sm text-ha-muted">
              {node.failures.setup ? failureView(node.failures.setup).hint : "The adapter didn't confirm the setup."}
            </p>
          </div>
        </div>
      );
      footer = (
        <>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button onClick={finish}>Try again</Button>
        </>
      );
    } else if (view === "ready") {
      body = (
        <div className="flex gap-3">
          <Info className="h-6 w-6 shrink-0 text-info" />
          <div className="space-y-1">
            <p className="text-sm font-medium">One more step</p>
            <p className="text-sm text-ha-muted">Confirm that the adapter is set up for your AC.</p>
            {(error ?? storeError) && <p className="text-sm text-fault">{error ?? storeError}</p>}
          </div>
        </div>
      );
      footer = (
        <>
          <Button variant="ghost" onClick={onClose}>
            Later
          </Button>
          <Button onClick={finish}>Finish setup</Button>
        </>
      );
    } else {
      body = (
        <div className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin text-info" />
          <p className="text-sm text-ha-muted">
            {view === "verifying" ? "Checking that the new firmware runs well…" : "Finishing the setup…"}
          </p>
        </div>
      );
      footer = (
        <Button variant="ghost" onClick={onClose}>
          Close
        </Button>
      );
    }
  } else {
    const acOk = acAnswering(node);
    body = acOk ? (
      <div className="flex gap-3">
        <CheckCircle2 className="h-6 w-6 shrink-0 text-ok" />
        <div className="space-y-1">
          <p className="text-sm font-medium">All set</p>
          <p className="text-sm text-ha-muted">Your adapter is set up and talking to your AC.</p>
        </div>
      </div>
    ) : (
      <div className="flex gap-3">
        <Info className="h-6 w-6 shrink-0 text-warn" />
        <div className="space-y-1">
          <p className="text-sm font-medium">Set up, but your AC isn't answering yet</p>
          <p className="text-sm text-ha-muted">
            Check that the adapter is plugged into the right connector and the indoor unit is powered. Some units need
            different connection settings. <CompatibilityLink />
          </p>
        </div>
      </div>
    );
    footer = (
      <>
        {!acOk && node.recipe?.supported && (
          <Button variant="outline" onClick={() => setActiveModal("recipe", node)}>
            Connection settings
          </Button>
        )}
        <Button onClick={onClose}>Done</Button>
      </>
    );
  }

  return {
    node,
    shown,
    subtitle: shown === "pick" ? "Which AC is this adapter connected to?" : undefined,
    body: <div className="py-2">{body}</div>,
    footer: <div className="flex flex-wrap justify-end gap-2 w-full">{footer}</div>,
  };
}

/** The setup as a dialog of its own (a card's "Set up"). The add-an-adapter walkthrough embeds the same flow. */
export const SetupDialog: React.FC<{ nodeId: string; onClose: () => void }> = ({ nodeId, onClose }) => {
  const flow = useSetupFlow(nodeId, onClose);
  if (!flow) return null;
  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={flow.shown === "done" ? <Check className="h-5 w-5" /> : <AirConditioner className="h-5 w-5" />}
      title={`Set up ${flow.node.name}`}
      subtitle={flow.subtitle}
      footer={flow.footer}
    >
      {flow.body}
    </OpenModal>
  );
};
