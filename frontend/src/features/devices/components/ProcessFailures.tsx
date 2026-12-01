import * as React from "react";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "@/components/ui/icons";
import { BannerBox } from "@/components/layout/BannerBox";
import type { FleetNode, ProcessKind } from "@/features/fleet";
import { failureView } from "../copy";

const ORDER: ProcessKind[] = ["ota", "recipe", "action", "setup"];

/**
 * Every recorded process failure of a node (update, restart/go back, connection settings) as a
 * dismissible banner. One component for all processes: a new process only needs a `ProcessKind`,
 * its codes in `FAILURE_HINT`, and a title in `PROCESS_FAILURE_TITLE`. Wording is chosen from the
 * backend's `code`; the technical `detail` is never shown here.
 */
export const ProcessFailures: React.FC<{ node: FleetNode }> = ({ node }) => {
  const dismissFailure = useOpenHVACStore((s) => s.dismissFailure);
  const failures = ORDER.map((p) => node.failures?.[p]).filter((f) => f !== undefined);
  if (failures.length === 0) return null;

  return (
    <div className="space-y-2" role="status">
      {failures.map((f) => {
        const { title, hint } = failureView(f);
        return (
          <BannerBox
            key={f.process}
            variant="error"
            icon={<AlertCircle className="h-5 w-5" />}
            title={title}
            description={hint}
            actions={
              <Button variant="ghost" size="sm" onClick={() => dismissFailure(node, f.process)}>
                Dismiss
              </Button>
            }
          />
        );
      })}
    </div>
  );
};
