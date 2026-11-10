import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Check } from "lucide-react";

interface ActionConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: React.ReactNode;
  icon: React.ReactNode;
  iconContainerClass?: string;
  confirmLabel: string;
  confirmingLabel: string;
  confirmedLabel: string;
  confirmButtonClass?: string;
  onConfirm: () => Promise<void>;
}

export const ActionConfirmDialog: React.FC<ActionConfirmDialogProps> = ({
  open,
  onClose,
  title,
  description,
  icon,
  iconContainerClass = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel,
  confirmingLabel,
  confirmedLabel,
  confirmButtonClass = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [actionDone, setActionDone] = useState(false);

  const handleClose = () => {
    if (isLoading) return;
    setActionDone(false);
    onClose();
  };

  const handleExecute = async () => {
    setIsLoading(true);
    try {
      await onConfirm();
      setActionDone(true);
      setTimeout(() => {
        handleClose();
      }, 1200);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-md bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] text-[var(--ha-text-primary,#f3f4f6)] rounded-xl shadow-2xl">
        <DialogHeader>
          <div
            className={`h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${iconContainerClass}`}
          >
            {icon}
          </div>
          <DialogTitle className="text-base font-semibold text-[var(--ha-text-primary,#f3f4f6)]">
            {title}
          </DialogTitle>
          <DialogDescription className="text-xs text-[var(--ha-text-secondary,#9ca3af)] pt-1 leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4 gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={isLoading}
            onClick={handleClose}
            className="text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            disabled={isLoading || actionDone}
            onClick={handleExecute}
            className={`text-xs font-medium flex items-center gap-1.5 transition-colors ${confirmButtonClass}`}
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : actionDone ? (
              <Check className="h-3.5 w-3.5 text-emerald-300" />
            ) : null}
            <span>
              {actionDone
                ? confirmedLabel
                : isLoading
                ? confirmingLabel
                : confirmLabel}
            </span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
