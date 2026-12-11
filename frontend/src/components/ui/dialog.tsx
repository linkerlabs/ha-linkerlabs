import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "@/components/ui/icons";
import { cn } from "@/core/utils";
import { usePortalContainer } from "@/core/boilerplate";

interface DialogContextValue {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DialogContext = React.createContext<DialogContextValue>({});

export const Dialog: React.FC<{
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}> = ({ open, onOpenChange, children }) => {
  return (
    <DialogContext.Provider value={{ open, onOpenChange }}>
      {children}
    </DialogContext.Provider>
  );
};

export const DialogTrigger: React.FC<{
  children: React.ReactNode;
  asChild?: boolean;
  onClick?: () => void;
}> = ({ children, onClick }) => {
  const { onOpenChange } = React.useContext(DialogContext);
  return (
    <div
      onClick={() => {
        onOpenChange?.(true);
        onClick?.();
      }}
    >
      {children}
    </div>
  );
};

export const DialogOverlay = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { onOpenChange } = React.useContext(DialogContext);
  return (
    <div
      ref={ref}
      onClick={() => onOpenChange?.(false)}
      className={cn(
        "fixed inset-0 z-50 bg-black/80 transition-opacity animate-in fade-in duration-150",
        className
      )}
      {...props}
    />
  );
});
DialogOverlay.displayName = "DialogOverlay";

export type DialogSize = "sm" | "md" | "lg" | "xl" | "full";

const dialogSizeClasses: Record<DialogSize, string> = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  full: "max-w-6xl",
};

export interface DialogContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  size?: DialogSize;
  overlayClassName?: string;
}

export const DialogContent = React.forwardRef<
  HTMLDivElement,
  DialogContentProps
>(({ className, children, size = "md", overlayClassName, ...props }, ref) => {
  const { open, onOpenChange } = React.useContext(DialogContext);
  const portalContainer = usePortalContainer();

  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange?.(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  const content = (
    <div
      className={cn(
        "fixed inset-0 z-50 overflow-y-auto overscroll-contain p-2 sm:p-4 md:p-6 flex min-h-full items-center justify-center",
        overlayClassName
      )}
    >
      {/* Click-outside backdrop */}
      <DialogOverlay />

      {/* Modal Dialog Box */}
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        className={cn(
          "relative z-50 flex flex-col w-full my-auto min-h-0",
          // Responsive max height preventing off-screen overflow on mobile
          // Follows the overlay (fixed inset-0, padded), not viewport units: the panel can sit under Home Assistant chrome
          "max-h-full",
          // Size tiers
          dialogSizeClasses[size],
          // Theme styling
          "border border-ha-border bg-ha-card text-ha-text shadow-2xl rounded-2xl sm:rounded-xl",
          // Internal spacing
          "p-4 sm:p-6 gap-3 sm:gap-4",
          // Layout/paint containment: reflow inside the dialog never invalidates the page behind it.
          "[contain:layout_paint_style]",
          // Entrance animation
          "animate-in zoom-in-95 fade-in duration-150",
          className
        )}
        {...props}
      >
        {children}
        <button
          type="button"
          onClick={() => onOpenChange?.(false)}
          aria-label="Close dialog"
          className="absolute right-3 top-3 sm:right-4 sm:top-4 z-10 rounded-lg p-1.5 text-ha-muted hover:text-ha-text hover:bg-ha-card-subtle transition-colors focus:outline-none focus:ring-1 focus:ring-ha-primary"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>
  );

  return portalContainer ? createPortal(content, portalContainer) : content;
});
DialogContent.displayName = "DialogContent";

export const DialogBody = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex-1 min-h-0 overflow-y-auto overscroll-contain pr-1 -mr-1",
      className
    )}
    {...props}
  />
);
DialogBody.displayName = "DialogBody";

export const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className
    )}
    {...props}
  />
);
DialogHeader.displayName = "DialogHeader";

export const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
);
DialogFooter.displayName = "DialogFooter";

export const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn(
      "text-lg font-medium leading-none tracking-tight text-foreground",
      className
    )}
    {...(props as any)}
  />
));
DialogTitle.displayName = "DialogTitle";

export const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
DialogDescription.displayName = "DialogDescription";

export const DialogClose: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { onOpenChange } = React.useContext(DialogContext);
  return <div onClick={() => onOpenChange?.(false)}>{children}</div>;
};

export const DialogPortal: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <>{children}</>;
