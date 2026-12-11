import * as React from "react";
import { cn } from "@/core/utils";
import { Check, Copy } from "@/components/ui/icons";

export interface CopyButtonProps {
  value: string;
  /** What is being copied, for the accessible name ("IP address"). */
  label?: string;
  className?: string;
}

/** Icon button that copies `value` and confirms with a check for 1.5 s. */
export const CopyButton: React.FC<CopyButtonProps> = ({ value, label, className }) => {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (e: Event) => {
    e.stopPropagation();
    try {
      await navigator.clipboard?.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: leave the icon unchanged rather than claim success */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      title={copied ? "Copied" : `Copy${label ? ` ${label}` : ""}`}
      aria-label={copied ? "Copied" : `Copy ${label ?? value}`}
      className={cn(
        "allow-offline shrink-0 p-1 rounded text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors",
        className
      )}
    >
      {copied ? <Check className="h-4 w-4 text-ok" /> : <Copy className="h-4 w-4" />}
    </button>
  );
};

/** A value with its copy button: `192.168.1.40 [copy]`. */
export const CopyableText: React.FC<{
  value: string;
  label?: string;
  mono?: boolean;
  className?: string;
}> = ({ value, label, mono, className }) => (
  <span className={cn("inline-flex items-center gap-1 min-w-0", className)}>
    <span className={cn("truncate select-text", mono && "font-mono")}>{value}</span>
    <CopyButton value={value} label={label} />
  </span>
);
