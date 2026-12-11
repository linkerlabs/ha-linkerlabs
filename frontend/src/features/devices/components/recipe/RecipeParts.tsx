import * as React from "react";
import { cn } from "@/core/utils";
import { Check, Loader2 } from "@/components/ui/icons";
import type { RecipeState } from "@/features/fleet";
import { RECIPE_STEPS } from "../../copy";

/** Selectable row in the recipe picker. */
export const OptionButton: React.FC<{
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

/** Progress list shown while a recipe is being applied. */
export const Steps: React.FC<{ state: RecipeState }> = ({ state }) => {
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
