import * as React from "react";
import { cn } from "@/core/utils";
import { MoreVertical, type IconComponent } from "@/components/ui/icons";

export interface MenuItem {
  key: string;
  label: string;
  icon?: IconComponent;
  onSelect: () => void;
  disabled?: boolean;
  destructive?: boolean;
  /** Why the item is disabled (shown on hover). */
  hint?: string;
  /** Draw a divider above this item. */
  separated?: boolean;
}

/** Small kebab menu anchored to its trigger (renders inside the shadow root). */
export const OverflowMenu: React.FC<{ items: MenuItem[]; label?: string; className?: string }> = ({
  items,
  label = "More actions",
  className,
}) => {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e: Event) => {
      const path = e.composedPath();
      if (rootRef.current && !path.includes(rootRef.current)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointer, true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer, true);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
        className="allow-offline h-9 w-9 rounded-full flex items-center justify-center text-ha-muted hover:bg-ha-card-subtle hover:text-ha-text transition-colors"
      >
        <MoreVertical className="h-5 w-5" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 bottom-full mb-1 z-30 min-w-[220px] rounded-lg border border-ha-border bg-ha-card py-1 shadow-lg"
        >
          {items.map((item) => (
            <React.Fragment key={item.key}>
              {item.separated && <div className="my-1 h-px bg-ha-divider" />}
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                title={item.disabled ? item.hint : undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(false);
                  item.onSelect();
                }}
                className={cn(
                  "allow-offline w-full flex items-center gap-3 px-3 py-2 text-sm text-left transition-colors",
                  "hover:bg-ha-card-subtle disabled:opacity-40 disabled:pointer-events-none",
                  item.destructive ? "text-fault" : "text-ha-text"
                )}
              >
                {item.icon && <item.icon className="h-5 w-5 shrink-0 text-ha-muted" />}
                <span>{item.label}</span>
              </button>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};
