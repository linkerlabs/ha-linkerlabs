import * as React from "react";
import type { DialogSize } from "@/components/ui/dialog";
import { useOpenHVACStore } from "@/store/useOpenHVACStore";
import type { DetailTab } from "@/store/slices/types";

export type { DetailTab };

export const DETAIL_TABS: ReadonlyArray<readonly [DetailTab, string]> = [
  ["overview", "Overview"],
  ["diagnostics", "Diagnostics"],
  ["terminal", "Terminal"],
  ["settings", "Settings"],
];

export interface TabLayout {
  /** Dialog width preset while this tab is showing. */
  dialogSize: DialogSize;
  /** Fixed pane height (scrolls inside). Literal classes so Tailwind can see them. */
  pane: string;
  /** Same height as a minimum, for panes allowed to grow with their content. */
  paneMin: string;
}

const NORMAL: TabLayout = {
  dialogSize: "xl",
  pane: "h-[min(58vh,520px)]",
  paneMin: "min-h-[min(58vh,520px)]",
};

const LARGE: TabLayout = {
  dialogSize: "full",
  pane: "h-[min(72vh,760px)]",
  paneMin: "min-h-[min(72vh,760px)]",
};

/**
 * Default footprint per tab (unlisted tabs use NORMAL). The console opens large.
 * A manual resize (useResizableDialog) takes over from these for every tab.
 */
const TAB_LAYOUT: Partial<Record<DetailTab, TabLayout>> = {
  terminal: LARGE,
};

export interface DetailTabsApi {
  tab: DetailTab;
  setTab: (tab: DetailTab) => void;
  /** The tab's automatic footprint (ignored once the user has resized the dialog). */
  layout: TabLayout;
  /** Back to the first tab (call when the device changes). */
  reset: () => void;
}

/**
 * Tab state + the automatic layout that goes with it. The dialog calls this to size itself and
 * passes the result down, so the container and its content always agree.
 */
export function useDetailTabs(initial: DetailTab = "overview"): DetailTabsApi {
  const [tab, setTab] = React.useState<DetailTab>(initial);
  const layout = TAB_LAYOUT[tab] ?? NORMAL;
  const reset = React.useCallback(() => setTab(initial), [initial]);
  return React.useMemo(() => ({ tab, setTab, layout, reset }), [tab, layout, reset]);
}

/**
 * Switch to the tab another part of the UI asked for (e.g. the card's terminal button) when it is
 * addressed to `nodeId`. The request is one-shot: it is cleared as soon as it is applied.
 */
export function useRequestedDetailTab(
  nodeId: string | null,
  setTab: (tab: DetailTab) => void,
  enabled = true
): void {
  const requested = useOpenHVACStore((s) => s.requestedTab);
  const takeRequestedTab = useOpenHVACStore((s) => s.takeRequestedTab);
  React.useEffect(() => {
    if (!enabled || !nodeId || requested?.nodeId !== nodeId) return;
    const tab = takeRequestedTab(nodeId);
    if (tab) setTab(tab);
  }, [enabled, nodeId, requested, takeRequestedTab, setTab]);
}
