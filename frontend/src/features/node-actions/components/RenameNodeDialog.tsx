import React, { useState } from "react";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Check, Loader2, Pencil } from "@/components/ui/icons";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { FleetNode } from "@/features/fleet";

const MAX_LEN = 64;

interface Props {
  node: FleetNode;
  onClose: () => void;
}

/** The user's own name for the adapter. It is Home Assistant's own rename, so the thermostat card follows it. */
export const RenameNodeDialog: React.FC<Props> = ({ node, onClose }) => {
  const renameNode = useOpenHVACStore((s) => s.renameNode);
  const [value, setValue] = useState(node.custom_name ?? "");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const trimmed = value.trim();
  const unchanged = trimmed === (node.custom_name ?? "");

  const close = () => {
    if (!busy) onClose();
  };

  const save = async () => {
    setBusy(true);
    setError(null);
    const failure = await renameNode(node, trimmed);
    setBusy(false);
    if (failure) {
      setError(failure);
      return;
    }
    setDone(true);
    setTimeout(onClose, 900);
  };

  return (
    <OpenModal
      open
      onOpenChange={close}
      size="sm"
      icon={<Pencil className="h-5 w-5" />}
      iconClassName="bg-ha-primary/10 text-ha-primary border border-ha-primary/20"
      title="Rename this adapter"
      subtitle="The name you choose is used by the thermostat card and the device page in Home Assistant too. Entity ids and automations are not changed."
      footer={
        <div className="flex items-center justify-end gap-2 w-full">
          <Button variant="outline" size="sm" disabled={busy} onClick={close} className="text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text">
            Cancel
          </Button>
          <Button size="sm" disabled={busy || done || unchanged} onClick={save} className="text-xs font-medium flex items-center gap-1.5">
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : done ? <Check className="h-3.5 w-3.5 text-ok" /> : null}
            <span>{done ? "Saved" : busy ? "Saving…" : trimmed ? "Save name" : "Use default name"}</span>
          </Button>
        </div>
      }
    >
      <div className="py-2 space-y-1.5">
        <label htmlFor="rename-node" className="text-xs font-medium text-ha-muted block">
          Name
        </label>
        <input
          id="rename-node"
          type="text"
          value={value}
          maxLength={MAX_LEN}
          autoFocus
          placeholder={node.custom_name ? "Leave empty to use the default name" : node.name}
          onChange={(e) => setValue((e.target as HTMLInputElement).value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !unchanged && !busy) void save();
          }}
          className="w-full px-2.5 py-1.5 rounded-lg bg-ha-bg border border-ha-border text-ha-text text-sm focus:outline-none focus:border-ha-primary transition-colors"
        />
        <p className="text-xs text-ha-muted">For example "Living room AC". Empty goes back to the default name.</p>
        {error && <p className="text-xs text-fault">{error}</p>}
      </div>
    </OpenModal>
  );
};
