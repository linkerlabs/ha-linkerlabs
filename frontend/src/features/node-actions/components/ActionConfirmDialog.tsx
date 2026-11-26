import React, { useState } from "react";
import { OpenModal } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Loader2, Check } from "@/components/ui/icons";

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
  iconContainerClass = "bg-warn/10 text-warn border border-warn/20",
  confirmLabel,
  confirmingLabel,
  confirmedLabel,
  confirmButtonClass = "bg-warn hover:bg-warn/90 text-primary-foreground",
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
    <OpenModal
      open={open}
      onOpenChange={handleClose}
      size="sm"
      icon={icon}
      iconClassName={iconContainerClass}
      title={title}
      subtitle={description}
      footer={
        <div className="flex items-center justify-end gap-2 w-full">
          <Button
            variant="outline"
            size="sm"
            disabled={isLoading}
            onClick={handleClose}
            className="text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text"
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
              <Check className="h-3.5 w-3.5 text-ok" />
            ) : null}
            <span>
              {actionDone
                ? confirmedLabel
                : isLoading
                ? confirmingLabel
                : confirmLabel}
            </span>
          </Button>
        </div>
      }
    />
  );
};
