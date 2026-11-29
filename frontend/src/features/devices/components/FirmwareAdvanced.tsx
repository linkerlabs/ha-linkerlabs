import * as React from "react";
import { cn } from "@/core/utils";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { ChevronDown, FileUp, Undo } from "@/components/ui/icons";
import { ManualInstallPanel } from "@/features/firmware/manual";
import { revertHint, type FleetNode } from "@/features/fleet";
import { TRIAL_HINT } from "../busy";
import { TEST_BYPASS_GUARDS, bypassStatus } from "../testBypass";

const AdvancedRow: React.FC<{
  title: string;
  hint: string;
  action: React.ReactNode;
}> = ({ title, hint, action }) => (
  <div className="flex items-center justify-between gap-3 py-2">
    <div className="min-w-0">
      <p className="text-sm font-medium">{title}</p>
      <p className="text-sm text-ha-muted">{hint}</p>
    </div>
    <div className="shrink-0">{action}</div>
  </div>
);

/**
 * Expert firmware tools, collapsed by default: install a file, go back one version.
 * Both end up in FirmwareProgress at the top of the details.
 */
export const FirmwareAdvanced: React.FC<{ node: FleetNode; disabled: boolean }> = ({ node, disabled }) => {
  const setActiveModal = useOpenHVACStore((s) => s.setActiveModal);
  const [open, setOpen] = React.useState(false);
  const [installing, setInstalling] = React.useState(false);

  return (
    <div className="pt-1">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="allow-offline flex items-center gap-1 text-sm font-medium text-ha-muted hover:text-ha-text"
      >
        <ChevronDown className={cn("h-4 w-4 transition-transform", !open && "-rotate-90")} />
        Advanced
      </button>

      {open && (
        <div className="mt-1 pl-5 divide-y divide-ha-divider">
          {installing ? (
            <div className="py-2">
              <ManualInstallPanel
                node={node}
                onDone={() => {
                  setInstalling(false);
                  setOpen(false);
                }}
              />
            </div>
          ) : (
            <AdvancedRow
              title="Install from a file"
              hint="Use a firmware file from your computer instead of a published release."
              action={
                <Button variant="outline" size="sm" disabled={disabled} onClick={() => setInstalling(true)} className="gap-2">
                  <FileUp className="h-4 w-4" />
                  Choose file
                </Button>
              }
            />
          )}
          <AdvancedRow
            title="Go back to the previous firmware"
            hint={
              TEST_BYPASS_GUARDS
                ? bypassStatus(!disabled)
                : node.trial_active
                  ? TRIAL_HINT
                  : revertHint(node.previous_firmware)
            }
            action={
              <Button
                variant="outline"
                size="sm"
                disabled={disabled || (!TEST_BYPASS_GUARDS && !node.previous_firmware?.can_revert)}
                onClick={() => setActiveModal("rollback", node)}
                className="gap-2 text-fault"
              >
                <Undo className="h-4 w-4" />
                Go back
              </Button>
            }
          />
        </div>
      )}
    </div>
  );
};
