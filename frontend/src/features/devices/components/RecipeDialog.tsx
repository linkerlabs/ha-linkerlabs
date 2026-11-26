import * as React from "react";
import { cn } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { useNode } from "@/store/selectors";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { AlertTriangle, Cable, Check, CheckCircle2, ChevronDown, Info, Loader2 } from "@/components/ui/icons";
import type { FleetNode, NodeRecipeOption, Parity, RecipeState, UartProfile } from "@/features/fleet";
import { useCatalogBrand } from "../hooks/useDeviceActions";
import {
  RECIPE_BLOCK_COPY,
  RECIPE_STEPS,
  activeRecipeLabel,
  lineInversion,
  overlaySummary,
  uartFormat,
} from "../copy";

type Step = "pick" | "custom" | "applying" | "result";
type Choice =
  | { kind: "recipe"; recipe: NodeRecipeOption }
  | { kind: "default" }
  | { kind: "revert" }
  | { kind: "custom"; uart: UartProfile };

const BAUDS = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200];
const BUSY: RecipeState[] = ["applying", "awaiting_ac"];

const OptionButton: React.FC<{
  title: string;
  detail: string;
  badge?: React.ReactNode;
  current?: boolean;
  disabledReason?: string | null;
  onClick: () => void;
}> = ({ title, detail, badge, current, disabledReason, onClick }) => (
  <button
    type="button"
    disabled={Boolean(disabledReason)}
    onClick={onClick}
    className={cn(
      "w-full text-left rounded-lg border px-3 py-3 transition-colors",
      "border-ha-border hover:border-ha-primary hover:bg-ha-card-subtle/50",
      "disabled:hover:border-ha-border disabled:hover:bg-transparent disabled:cursor-default disabled:opacity-60",
      current && "border-ha-primary"
    )}
  >
    <span className="flex items-center justify-between gap-2">
      <span className="text-sm font-medium break-words min-w-0">{title}</span>
      {current ? <span className="text-xs text-ha-primary shrink-0">Current</span> : badge}
    </span>
    <span className="block text-sm text-ha-muted break-words">{detail}</span>
    {disabledReason && <span className="block text-xs text-warn mt-1">{disabledReason}</span>}
  </button>
);

const Steps: React.FC<{ state: RecipeState }> = ({ state }) => {
  const current = RECIPE_STEPS.findIndex((s) => s.states.includes(state));
  return (
    <ol className="space-y-2.5">
      {RECIPE_STEPS.map((s, i) => {
        const done = current > i || state === "completed";
        const active = i === current;
        return (
          <li key={s.key} className="flex items-center gap-3 text-sm">
            <span
              className={cn(
                "h-6 w-6 rounded-full flex items-center justify-center shrink-0 border",
                done && "bg-ok text-primary-foreground border-ok",
                active && "border-info text-info",
                !done && !active && "border-ha-border text-ha-muted"
              )}
            >
              {done ? <Check className="h-4 w-4" /> : active ? <Loader2 className="h-4 w-4 animate-spin" /> : i + 1}
            </span>
            <span className={cn(!done && !active && "text-ha-muted")}>{s.label}</span>
          </li>
        );
      })}
    </ol>
  );
};

const SelectField: React.FC<{
  label: string;
  value: string;
  disabled: boolean;
  options: [string, string][];
  onChange: (v: string) => void;
}> = ({ label, value, disabled, options, onChange }) => (
  <label className="flex items-center justify-between gap-3 text-sm py-1.5">
    <span className={cn(disabled && "text-ha-muted")}>{label}</span>
    <select
      value={value}
      disabled={disabled}
      onChange={(e) => onChange((e.currentTarget as HTMLSelectElement).value)}
      className="rounded-md border border-ha-border bg-ha-bg text-ha-text px-2 py-1 text-sm disabled:opacity-60"
    >
      {options.map(([v, l]) => (
        <option key={v} value={v}>
          {l}
        </option>
      ))}
    </select>
  </label>
);

/** Custom overrides: line inversion up front; baud / format behind "Advanced". */
const CustomEditor: React.FC<{
  node: FleetNode;
  value: UartProfile;
  onChange: (u: UartProfile) => void;
}> = ({ node, value, onChange }) => {
  const [advanced, setAdvanced] = React.useState(
    value.baud !== undefined || value.parity !== undefined || value.stop_bits !== undefined
  );
  const fmt = Boolean(node.recipe?.format_supported);
  const set = (patch: Partial<UartProfile>) => {
    const next: UartProfile = { ...value, ...patch };
    (Object.keys(next) as (keyof UartProfile)[]).forEach((k) => next[k] === undefined && delete next[k]);
    onChange(next);
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-ha-muted">
        Only change these if your installer or the AC's documentation says so. Under Advanced, anything left on
        "Brand default" keeps the brand's own setting.
      </p>
      <div className="divide-y divide-ha-divider">
        {(
          [
            ["inv_rx", "Invert RX line", "Data coming from the AC"],
            ["inv_tx", "Invert TX line", "Data going to the AC"],
          ] as const
        ).map(([key, label, hint]) => (
          <label key={key} className="flex items-center justify-between gap-3 py-2 cursor-pointer">
            <span>
              <span className="block text-sm">{label}</span>
              <span className="block text-xs text-ha-muted">{hint}</span>
            </span>
            <Switch checked={Boolean(value[key])} onCheckedChange={(v) => set({ [key]: v })} aria-label={label} />
          </label>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setAdvanced((v) => !v)}
        aria-expanded={advanced}
        className="flex items-center gap-1 text-sm font-medium text-ha-primary"
      >
        <ChevronDown className={cn("h-4 w-4 transition-transform", advanced && "rotate-180")} />
        Advanced
      </button>
      {advanced && (
        <div className="rounded-lg border border-ha-border p-3 space-y-1">
          {!fmt && (
            <p className="flex gap-2 text-xs text-ha-muted pb-1">
              <Info className="h-4 w-4 shrink-0 text-info" />
              This firmware can't change the baud rate or data format yet.
            </p>
          )}
          <SelectField
            label="Baud rate"
            disabled={!fmt}
            value={value.baud ? String(value.baud) : ""}
            options={[["", "Brand default"], ...BAUDS.map((b) => [String(b), `${b}`] as [string, string])]}
            onChange={(v) => set({ baud: v ? Number(v) : undefined })}
          />
          <SelectField
            label="Parity"
            disabled={!fmt}
            value={value.parity ?? ""}
            options={[
              ["", "Brand default"],
              ["none", "None"],
              ["even", "Even"],
              ["odd", "Odd"],
            ]}
            onChange={(v) => set({ parity: (v || undefined) as Parity | undefined })}
          />
          <SelectField
            label="Stop bits"
            disabled={!fmt}
            value={value.stop_bits ? String(value.stop_bits) : ""}
            options={[
              ["", "Brand default"],
              ["1", "1"],
              ["2", "2"],
            ]}
            onChange={(v) => set({ stop_bits: v ? (Number(v) as 1 | 2) : undefined })}
          />
        </div>
      )}
    </div>
  );
};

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
  const busyElsewhere = node.ota_in_progress || Boolean(node.action_in_progress);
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
    body = <CustomEditor node={node} value={custom} onChange={setCustom} />;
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
            <p className="text-sm text-ha-muted">{error || recipe.error || "The adapter kept its previous settings."}</p>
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
