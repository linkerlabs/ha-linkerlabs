import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  DialogSize,
} from "@/components/ui/dialog";
import { cn } from "@/core/utils";

export interface OpenModalProps {
  /** Controlled open state */
  open?: boolean;
  /** Callback on open state change */
  onOpenChange?: (open: boolean) => void;
  /** Responsive size preset ('sm' | 'md' | 'lg' | 'xl' | 'full') */
  size?: DialogSize;
  /** Modal title text or node */
  title?: React.ReactNode;
  /** Modal subtitle description text or node */
  subtitle?: React.ReactNode;
  /** Lead icon element rendered in a theme-styled icon frame */
  icon?: React.ReactNode;
  /** Custom classes for the icon frame */
  iconClassName?: string;
  /** Optional badge rendered alongside title (e.g. version or status) */
  badge?: React.ReactNode;
  /** Optional header toolbar actions rendered right-aligned */
  headerActions?: React.ReactNode;
  /** Modal footer action bar */
  footer?: React.ReactNode;
  /** Scrollable modal body content */
  children?: React.ReactNode;
  /** Custom className applied to DialogContent */
  className?: string;
  /** Custom className applied to DialogBody */
  bodyClassName?: string;
  /** Ref to the dialog box (e.g. for resizing). */
  contentRef?: React.Ref<HTMLDivElement>;
  /** Inline style for the dialog box (e.g. a user-chosen size). */
  contentStyle?: React.CSSProperties;
  /** Rendered inside the dialog box after the body (e.g. resize handles). */
  overlay?: React.ReactNode;
}

/**
 * Standard responsive modal base layout component for LinkerLabs OpenHVAC.
 *
 * Enforces:
 * 1. Mobile overflow containment (prevents off-screen header/footer clipping via dynamic dvh max-heights).
 * 2. Responsive scaling tiers ('sm', 'md', 'lg', 'xl', 'full').
 * 3. Unified header, scrollable body, and footer lockup.
 * 4. Single-source-of-truth theme token consumption (--ha-card, --ha-border, --ha-text).
 */
export const OpenModal: React.FC<OpenModalProps> = ({
  open,
  onOpenChange,
  size = "md",
  title,
  subtitle,
  icon,
  iconClassName,
  badge,
  headerActions,
  footer,
  children,
  className,
  bodyClassName,
  contentRef,
  contentStyle,
  overlay,
}) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        ref={contentRef}
        style={contentStyle}
        size={size}
        className={cn("overflow-hidden", className)}
      >
        {/* Responsive Modal Header Lockup */}
        {(title || icon || subtitle || headerActions) && (
          <DialogHeader className="border-b border-ha-border pb-3 sm:pb-4 text-left">
            <div className="flex flex-wrap items-start justify-between gap-3 pr-8">
              <div className="flex items-start gap-2.5 sm:gap-3 min-w-0">
                {icon && (
                  <div
                    className={cn(
                      "h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0 flex items-center justify-center border border-ha-border bg-ha-card-subtle text-ha-primary",
                      iconClassName
                    )}
                  >
                    {icon}
                  </div>
                )}
                <div className="min-w-0 space-y-0.5">
                  {title && (
                    <DialogTitle className="text-sm sm:text-base font-semibold text-ha-text flex flex-wrap items-center gap-2">
                      <span>{title}</span>
                      {badge}
                    </DialogTitle>
                  )}
                  {subtitle && (
                    <DialogDescription className="text-xs text-ha-muted leading-relaxed line-clamp-2 sm:line-clamp-none">
                      {subtitle}
                    </DialogDescription>
                  )}
                </div>
              </div>

              {headerActions && (
                <div className="flex items-center gap-1.5 shrink-0 self-center">
                  {headerActions}
                </div>
              )}
            </div>
          </DialogHeader>
        )}

        {/* Scrollable / Content-Responsive Modal Body */}
        {children && (
          <DialogBody className={cn("py-1", bodyClassName)}>
            {children}
          </DialogBody>
        )}

        {/* Responsive Action Footer */}
        {footer && (
          <DialogFooter className="pt-2 sm:pt-3 border-t border-ha-border">
            {footer}
          </DialogFooter>
        )}
        {overlay}
      </DialogContent>
    </Dialog>
  );
};
