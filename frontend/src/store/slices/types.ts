import type { HomeAssistant } from "@/core/types";
import type {
  ActivityEntry, RestartHistory,
  ActivitySource,
  AdoptOutcome,
  FleetNode,
  ProcessKind,
  UnmanagedCandidate,
  FleetSummary,
  FirmwareCatalog,
  ReleaseChannel,
  SupportJob,
  UartProfile,
} from "@/features/fleet";
import type { TerminalLine, TerminalState } from "@/features/terminal";

export type ModalType =
  | "restart"
  | "rollback"
  | "changelog"
  | "settings"
  | "change_ac"
  | "version_history"
  | "update_all"
  | "add_adapter"
  | "recipe"
  | "setup"
  | "reset_setup"
  | "factory_reset"
  | "remove_node"
  | "rename_node"
  | "support"
  | null;

/** Tabs of the device detail view (dialog or inline card). */
export type DetailTab = "overview" | "diagnostics" | "terminal" | "settings";

export interface ActiveModalState {
  type: ModalType;
  node: FleetNode | null;
  targetVersion?: string;
}

export interface FleetSlice {
  fleetNodes: FleetNode[];
  unmanagedCandidates: UnmanagedCandidate[];
  fleetSummary: FleetSummary | null;
  catalog: FirmwareCatalog | null;
  isLoading: boolean;
  isRefreshing: boolean;
  telemetryTimestamps: Record<string, number>;
  isFetchingTelemetry: Record<string, boolean>;
  isTogglingVerboseDebug: Record<string, boolean>;

  subscribeFleet: () => Promise<() => void>;
  fetchFleet: (silent?: boolean) => Promise<void>;
  refreshFleet: () => Promise<void>;
  probeNode: (entryId?: string) => Promise<void>;
  restartNode: (nodeIdOrEntryId: string) => Promise<boolean>;
  /** Dismiss a recorded process failure (optimistic; the backend's node update confirms it). */
  dismissFailure: (node: FleetNode, process: ProcessKind) => Promise<boolean>;
  adoptCandidate: (candidateId: string, areaId?: string) => Promise<AdoptOutcome>;
  /** Take a board out of LinkerLabs (its ESPHome device stays). Resolves to an error message or null. */
  removeNode: (node: FleetNode) => Promise<string | null>;
  /** Give the adapter's device the user's own name (blank = back to the default); resolves to an error text or null. */
  renameNode: (node: FleetNode, name: string) => Promise<string | null>;
  /** The integration's own trail for one adapter (support aid); [] when it cannot be read. */
  /** Null when it could not be read. */
  fetchRestarts: (entryId: string) => Promise<RestartHistory | null>;
  fetchActivity: (entryId: string, options?: { source?: ActivitySource | null; limit?: number }) => Promise<ActivityEntry[]>;
  requestDiagnostics: (
    entryId: string,
    options?: { minIntervalMs?: number; timeout?: number; subpath?: string }
  ) => Promise<Record<string, any> | null>;
  setVerboseDebug: (entryId: string, enabled: boolean) => Promise<boolean>;
  focusNode: (nodeId: string | null) => Promise<void>;
  saveNodeMetadata: (
    entryId: string,
    metadata: {
      custom_notes?: string;
      indoor_model?: string;
      outdoor_model?: string;
      location_tag?: string;
    }
  ) => Promise<boolean>;
}

export interface FirmwareSlice {
  submitting: Record<string, boolean>;
  errors: Record<string, string>;
  changelogCache: Record<string, string>;

  /** Flash an explicit brand + version (brand switch, downgrade, or update). */
  flashNode: (node: FleetNode, targetBrand: string, targetVersion: string) => Promise<boolean>;
  /** Update a node to the backend-resolved target on its own brand + track. */
  updateNode: (node: FleetNode) => Promise<boolean>;
  /** Update exactly `summary.updatable_node_ids`. */
  updateAll: () => Promise<void>;
  setNodeChannel: (node: FleetNode, channel: ReleaseChannel | null) => Promise<boolean>;
  rollbackNode: (nodeIdOrEntryId: string) => Promise<boolean>;
  dismissRollbackAlert: (nodeIdOrEntryId: string) => Promise<boolean>;
  cancelFlash: (nodeIdOrEntryId: string) => Promise<boolean>;
  getReleaseNotes: (version?: string, brand?: string) => Promise<string | null>;
  /** Start applying a published recipe or custom overrides. Resolves to an error message or null. */
  applyRecipe: (node: FleetNode, target: { recipeId: string } | { custom: UartProfile }) => Promise<string | null>;
  revertRecipe: (node: FleetNode) => Promise<string | null>;
  useDefaultRecipe: (node: FleetNode) => Promise<string | null>;
}

/** Setup state commands; both resolve to an error message or null (progress arrives via `node_updated`). */
export interface SetupSlice {
  /** Tell the board the setup is done (the brand stays; a committed brand switch completes itself). */
  completeSetup: (node: FleetNode) => Promise<string | null>;
  /** `setup`: erase the saved recipe and the setup state (Wi-Fi kept). `full`: also erase Wi-Fi and restart. */
  resetSetup: (node: FleetNode, scope: "setup" | "full") => Promise<string | null>;
}

/** The diagnostics bundle jobs, by adapter (`entry_id`). Subscriptions outlive the dialog until the job is over. */
export interface SupportSlice {
  supportJobs: Record<string, SupportJob>;
  /** Start a collection and follow it. Resolves to an error message or null. */
  startSupport: (node: FleetNode, durationS: number, report: string, restartFirst: boolean) => Promise<string | null>;
  /** Follow the adapter's latest job again (a reopened dialog, a reloaded page). */
  watchSupport: (node: FleetNode) => Promise<void>;
  cancelSupport: (node: FleetNode) => Promise<void>;
  /** Drop the finished job from the panel (the file stays on the server until it expires). */
  forgetSupport: (node: FleetNode) => void;
}

export interface TerminalSlice {
  subscribeTerminal: (
    entryId: string,
    onLine: (line: TerminalLine) => void,
    onHistory?: (lines: TerminalLine[]) => void,
    onState?: (state: TerminalState, detail?: string, code?: string) => void
  ) => Promise<() => void>;
  sendTerminalData: (entryId: string, data: string) => Promise<boolean>;
}

export interface UISlice {
  /** Nodes expanded inline (single-column layout). */
  expandedNodes: Set<string>;
  /** Node whose details are shown in a dialog (multi-column layout). */
  detailNodeId: string | null;
  /** Tab the detail view should switch to when it next shows `nodeId` (one-shot; see `takeRequestedTab`). */
  requestedTab: { nodeId: string; tab: DetailTab } | null;
  searchQuery: string;
  activeModal: ActiveModalState;

  setSearchQuery: (query: string) => void;
  toggleExpanded: (nodeId: string) => void;
  /** Open the detail dialog for a node, optionally on a specific tab. */
  openDetail: (nodeId: string | null, tab?: DetailTab) => void;
  /** Single-column layout: expand the card's inline detail on a specific tab. */
  showDetailTab: (nodeId: string, tab: DetailTab) => void;
  /** Return and clear the tab requested for `nodeId` (null if none). */
  takeRequestedTab: (nodeId: string) => DetailTab | null;
  setActiveModal: (type: ModalType, node?: FleetNode | null, targetVersion?: string) => void;
}

export interface RootStore extends FleetSlice, FirmwareSlice, SetupSlice, SupportSlice, TerminalSlice, UISlice {
  hass: HomeAssistant | null;
  setHass: (hass: HomeAssistant) => void;
}
