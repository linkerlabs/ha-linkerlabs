import * as React from "react";
import { cn } from "@/core/utils";

export interface TelemetrySlotProps {
  value: React.ReactNode;
  format?: (val: any) => React.ReactNode;
  unit?: string;
  placeholder?: string;
  isMismatch?: boolean;
  mismatchReason?: string;
  className?: string;
  placeholderClassName?: string;
  title?: string;
}

export function isMissingValue(value: unknown): boolean {
  return (
    value === null ||
    value === undefined ||
    value === "" ||
    value === "unknown" ||
    value === "None" ||
    value === "—" ||
    value === "N/A" ||
    (typeof value === "number" && isNaN(value))
  );
}

export const TelemetrySlot: React.FC<TelemetrySlotProps> = ({
  value,
  format,
  unit,
  placeholder = "—",
  isMismatch = false,
  mismatchReason,
  className,
  placeholderClassName,
  title,
}) => {
  if (isMissingValue(value)) {
    return (
      <span
        className={cn("text-ha-muted/60 font-mono select-none tracking-widest", placeholderClassName, className)}
        title={title || "No telemetry received from node"}
      >
        {placeholder}
      </span>
    );
  }

  const renderedValue = format ? format(value) : value;

  if (isMissingValue(renderedValue)) {
    return (
      <span
        className={cn("text-ha-muted/60 font-mono select-none tracking-widest", placeholderClassName, className)}
        title={title || "No telemetry received from node"}
      >
        {placeholder}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1",
        isMismatch && "text-amber-400 font-semibold",
        className
      )}
      title={isMismatch ? (mismatchReason || "Telemetry mismatch detected") : title}
    >
      <span>
        {renderedValue}
        {unit ? ` ${unit}` : ""}
      </span>
      {isMismatch && (
        <span
          className="inline-block w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shrink-0"
          title={mismatchReason || "Mismatch detected"}
        />
      )}
    </span>
  );
};
