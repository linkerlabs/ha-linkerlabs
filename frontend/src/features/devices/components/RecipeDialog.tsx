import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Cable, CheckCircle2, Info } from "@/components/ui/icons";
import type { NodeRecipeOption, RecipeState, UartProfile } from "@/features/fleet";
import { nodeBusy } from "../busy";
import { CustomUartEditor } from "./recipe/CustomUartEditor";
import { OptionButton, Steps } from "./recipe/RecipeParts";
import { useCatalogBrand } from "../hooks/useDeviceActions";
import {
  RECIPE_BLOCK_COPY,
  activeRecipeLabel,
  lineInversion,
  overlaySummary,
  uartFormat,
  failureView,
} from "../copy";

type Step = "pick" | "custom" | "applying" | "result";
type Choice =
  | { kind: "recipe"; recipe: NodeRecipeOption }
  | { kind: "default" }
  | { kind: "revert" }
  | { kind: "custom"; uart: UartProfile };

const BUSY: RecipeState[] = ["applying", "awaiting_ac"];

/**
 * Connection settings: pick the recipe for this indoor unit model (or brand default / custom),
 * apply it live, then confirm the AC still answers. Never auto-reverts; the user decides.
 */
export const RecipeDialog: React.FC<{ nodeId: string; onClose: () => void }> = ({ nodeId, onClose }) => {
  const node = useNode(nodeId);
  const brand = useCatalogBrand(node?.brand ?? null);
  const applyRecipe = useOpenHVACStore((s) => s.applyRecipe);
  const revertRecipe = useOpenHVACStore((s) => s.revertRecipe);
  const useDefaultRecipe = useOpenHVACStore((s) => s.useDefaultRecipe);
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);

  const recipe = node?.recipe ?? null;
  const busyNow = recipe ? BUSY.includes(recipe.state) : false;
  const [step, setStep] = React.useState<Step>(busyNow ? "applying" : "pick");
  const [custom, setCustom] = React.useState<UartProfile>(() => {
    const a = recipe?.active;
    return a ? { inv_rx: Boolean(a.uart.inv_rx), inv_tx: Boolean(a.uart.inv_tx) } : { inv_rx: false, inv_tx: false };
  });
  const [choice, setChoice] = React.useState<Choice | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const sawBusy = React.useRef(busyNow);
  const startState = React.useRef<RecipeState | undefined>(recipe?.state);

  React.useEffect(() => {
    if (step !== "applying" || !recipe) return;
    if (BUSY.includes(recipe.state)) {
      sawBusy.current = true;
      return;
    }
    const terminal = recipe.state === "completed" || recipe.state === "failed";
    if (terminal && (sawBusy.current || recipe.state !== startState.current)) setStep("result");
  }, [step, recipe?.state, recipe]);

  if (!node || !recipe) return null;

  const run = async (c: Choice, action?: () => Promise<string | null>) => {
    setChoice(c);
    setError(null);
    sawBusy.current = false;
    startState.current = recipe.state;
    setStep("applying");
    const err = action
      ? await action()
      : c.kind === "recipe"
        ? await applyRecipe(node, { recipeId: c.recipe.id })
        : c.kind === "custom"
          ? await applyRecipe(node, { custom: c.uart })
          : c.kind === "default"
            ? await useDefaultRecipe(node)
            : await revertRecipe(node);
    if (err) {
      setError(err);
      setStep("result");
    }
  };

  const online = node.is_online !== false;
  const busyElsewhere = nodeBusy(node);
  const active = recipe.active;
  const currentId = active ? (active.source === "compiled" ? null : active.id) : undefined;
  const suggested = new Set(recipe.suggested);
  const ordered = [...recipe.recipes].sort((a, b) => Number(suggested.has(b.id)) - Number(suggested.has(a.id)));
  const base = brand?.uart ?? null;

  let body: React.ReactNode;
  let footer: React.ReactNode;

  if (!recipe.supported) {
    body = (
      <div className="flex gap-3">
        <Info className="h-6 w-6 shrink-0 text-info" />
        <div className="space-y-1">
          <p className="text-sm font-medium">This firmware can't change connection settings</p>
          <p className="text-sm text-ha-muted">
            Update the adapter to the latest firmware, then come back here to pick the settings for your indoor unit.
          </p>
        </div>
      </div>
    );
    footer = <Button onClick={onClose}>Close</Button>;
  } else if (step === "pick") {
    body = (
      <div className="space-y-3">
        <p className="text-sm text-ha-muted">
          Most indoor units work with the standard settings. Some models need different ones; pick yours if it's
          listed.
          {!node.indoor_model && recipe.recipes.length > 0 && (
            <>
              {" "}
              Add your indoor unit model in{" "}
              <button
                type="button"
                className="text-ha-primary underline-offset-2 hover:underline"
                onClick={() => setActiveModal("settings", node)}
              >
                Settings
              </button>{" "}
              and we'll suggest the right one.
            </>
          )}
        </p>
        <ul className="space-y-2">
          <li>
            <OptionButton
              title="Standard"
              detail={base ? `${brand?.brand_name ?? "Brand"} default · ${overlaySummary(base)}` : "The brand's own settings"}
              current={currentId === null}
              onClick={() => run({ kind: "default" })}
            />
          </li>
          {ordered.map((r) => (
            <li key={r.id}>
              <OptionButton
                title={r.name}
                detail={[overlaySummary(r.uart), r.models.length > 1 ? `Models: ${r.models.join(", ")}` : null, r.notes || null]
                  .filter(Boolean)
                  .join(" · ")}
                current={currentId === r.id}
                badge={
                  suggested.has(r.id) ? (
                    <span className="text-xs text-ok shrink-0">Matches your unit</span>
                  ) : r.verified ? (
                    <span className="text-xs text-ha-muted shrink-0">Verified</span>
                  ) : undefined
                }
                disabledReason={r.blocked ? RECIPE_BLOCK_COPY[r.blocked] : null}
                onClick={() => run({ kind: "recipe", recipe: r })}
              />
            </li>
          ))}
          <li>
            <OptionButton
              title="Custom…"
              detail="Set the line inversion yourself"
              current={currentId === "custom"}
              onClick={() => setStep("custom")}
            />
          </li>
        </ul>
      </div>
    );
    footer = (
      <Button variant="ghost" onClick={onClose}>
        Cancel
      </Button>
    );
  } else if (step === "custom") {
    body = <CustomUartEditor node={node} value={custom} onChange={setCustom} />;
    footer = (
      <>
        <Button variant="ghost" onClick={() => setStep("pick")}>
          Back
        </Button>
        <Button onClick={() => run({ kind: "custom", uart: custom })}>Apply</Button>
      </>
    );
  } else if (step === "applying") {
    body = (
      <div className="space-y-4">
        <p className="text-sm text-ha-muted">
          Applying the new settings. This takes about 30 seconds; the AC keeps running as it was.
        </p>
        <Steps state={recipe.state} />
      </div>
    );
    footer = (
      <Button variant="ghost" onClick={onClose}>
        Close
      </Button>
    );
  } else {
    const failed = Boolean(error) || recipe.state === "failed";
    const name =
      choice?.kind === "recipe"
        ? `Settings for ${choice.recipe.name}`
        : choice?.kind === "custom"
          ? "Your custom settings"
          : choice?.kind === "revert"
            ? "Your previous settings"
            : "Standard settings";
    if (failed) {
      body = (
        <div className="flex gap-3">
          <AlertTriangle className="h-6 w-6 shrink-0 text-fault" />
          <div className="space-y-1">
            <p className="text-sm font-medium">The settings weren't applied</p>
            <p className="text-sm text-ha-muted">{error || (node.failures.recipe ? failureView(node.failures.recipe).hint : "The adapter kept its previous settings.")}</p>
          </div>
        </div>
      );
      footer = (
        <>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button variant="outline" onClick={() => setStep("pick")}>
            Choose again
          </Button>
        </>
      );
    } else if (recipe.ac_response === "ok") {
      body = (
        <div className="flex gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-ok" />
          <div className="space-y-1">
            <p className="text-sm font-medium">Talking to your AC</p>
            <p className="text-sm text-ha-muted">{name} are active and your indoor unit is answering.</p>
            {recipe.persisted === false && (
              <p className="text-sm text-warn">
                The adapter could not save them, so they are lost when it restarts. Apply them again after a restart.
              </p>
            )}
          </div>
        </div>
      );
      footer = <Button onClick={onClose}>Done</Button>;
    } else {
      body = (
        <div className="flex gap-3">
          <Info className="h-6 w-6 shrink-0 text-warn" />
          <div className="space-y-1">
            <p className="text-sm font-medium">Didn't work: your AC isn't answering</p>
            <p className="text-sm text-ha-muted">
              {name} are active, but the indoor unit stopped responding. Go back to the previous settings, or try
              another option.
            </p>
          </div>
        </div>
      );
      footer = (
        <>
          <Button variant="ghost" onClick={onClose}>
            Keep anyway
          </Button>
          <Button variant="outline" onClick={() => setStep("pick")}>
            Try another
          </Button>
          {recipe.can_revert && (
            <Button onClick={() => run({ kind: "revert" }, () => revertRecipe(node))}>Go back</Button>
          )}
        </>
      );
    }
  }

  const blockedByState = !online || busyElsewhere;
  return (
    <OpenModal
      open
      onOpenChange={(open) => !open && onClose()}
      size="md"
      icon={<Cable className="h-5 w-5" />}
      title={`Connection settings for ${node.name}`}
      subtitle={
        step === "pick" && active
          ? `Now using: ${activeRecipeLabel(recipe)}${lineInversion(active.uart) ? ` · ${lineInversion(active.uart)}` : ""}${
              uartFormat(active.uart) ? ` · ${uartFormat(active.uart)}` : ""
            }`
          : undefined
      }
      footer={<div className="flex flex-wrap justify-end gap-2 w-full">{footer}</div>}
    >
      <div className="py-2">
        {blockedByState && (step === "pick" || step === "custom") ? (
          <p className="text-sm text-ha-muted">
            {online ? "Wait for the current task on this adapter to finish." : "The adapter is offline."}
          </p>
        ) : (
          body
        )}
      </div>
    </OpenModal>
  );
};
