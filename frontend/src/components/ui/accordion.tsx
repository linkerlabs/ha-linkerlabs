import * as React from "react";
import { ChevronDown } from "@/components/ui/icons";
import { cn } from "@/core/utils";

interface AccordionContextValue {
  expanded: string[];
  toggle: (value: string) => void;
}

const AccordionContext = React.createContext<AccordionContextValue>({
  expanded: [],
  toggle: () => {},
});

export const Accordion: React.FC<{
  type?: "single" | "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
  children: React.ReactNode;
}> = ({ value, defaultValue = [], onValueChange, className, children }) => {
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(defaultValue);
  const current = value !== undefined ? value : internalExpanded;

  const toggle = (itemVal: string) => {
    const next = current.includes(itemVal)
      ? current.filter((v) => v !== itemVal)
      : [...current, itemVal];
    if (value === undefined) setInternalExpanded(next);
    onValueChange?.(next);
  };

  return (
    <AccordionContext.Provider value={{ expanded: current, toggle }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  );
};

export const AccordionItem: React.FC<{
  value: string;
  className?: string;
  children: React.ReactNode;
}> = ({ className, children }) => (
  <div
    className={cn(
      "rounded-xl border border-ha-border bg-ha-card text-ha-text shadow-sm transition-all overflow-hidden mb-3",
      className
    )}
  >
    {children}
  </div>
);

export const AccordionTrigger: React.FC<{
  value?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ value = "", className, children }) => {
  const { expanded, toggle } = React.useContext(AccordionContext);
  const isOpen = expanded.includes(value);

  return (
    <button
      type="button"
      onClick={() => toggle(value)}
      className={cn(
        "flex flex-1 items-center justify-between p-4 font-medium transition-all hover:bg-ha-card-subtle text-left w-full",
        className
      )}
    >
      <div>{children}</div>
      <ChevronDown
        className={cn(
          "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ml-3",
          isOpen && "rotate-180"
        )}
      />
    </button>
  );
};

export const AccordionContent: React.FC<{
  value?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ value = "", className, children }) => {
  const { expanded } = React.useContext(AccordionContext);
  if (!expanded.includes(value)) return null;

  return (
    <div className={cn("overflow-hidden text-sm p-4 pt-0 transition-all", className)}>
      {children}
    </div>
  );
};
