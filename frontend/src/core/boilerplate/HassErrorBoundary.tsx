import React, { Component, type ErrorInfo, type ReactNode } from "react";

interface HassErrorBoundaryProps {
  children: ReactNode;
  name?: string;
}

interface HassErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Universal Error Boundary for Home Assistant Custom Elements.
 * Catches runtime React exceptions, preventing blank-card collapses
 * and isolating failures to the specific card instance.
 */
export class HassErrorBoundary extends Component<
  HassErrorBoundaryProps,
  HassErrorBoundaryState
> {
  public state: HassErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): HassErrorBoundaryState {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      error,
      errorInfo
    );
  }

  private handleRetry = (): void => {
    this.setState({ hasError: false, error: null });
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      const componentName = this.props.name || "OpenHVAC Component";
      const errorMessage =
        this.state.error?.message || "An unexpected rendering error occurred.";

      return (
        <div className="p-4 rounded-xl border border-fault/30 bg-fault/10 text-fault text-xs font-sans space-y-3 m-2 select-none">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-fault">
              <span className="text-sm">⚠️</span>
              <span>{componentName} Render Failure</span>
            </div>
            <button
              onClick={this.handleRetry}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-fault/20 hover:bg-fault/30 active:bg-fault/40 text-fault border border-fault/30 transition-colors"
            >
              Retry Render
            </button>
          </div>

          <p className="font-mono text-xs text-fault/80 bg-fault/10 p-2 rounded border border-fault/30 break-all">
            {errorMessage}
          </p>

          <p className="text-xs text-fault/60">
            The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
