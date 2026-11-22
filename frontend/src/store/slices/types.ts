import type { HomeAssistant } from "@/core/types";
import type {
  FleetNode,
  UnmanagedCandidate,
  FleetSummary,
} from "@/features/fleet";
import type { TerminalLine, TerminalState } from "@/features/terminal";

export type FilterStatus = "all" | "outdated" | "online" | "offline";
export type ModalType =
  | "restart"
  | "rollback"
  | "changelog"
  | "terminal"
  | "manual_ota"
  | "settings"
  | null;

export interface ActiveModalState {
  type: ModalType;
  node: FleetNode | null;
  targetVersion?: string;
}

export interface FleetSlice {
  fleetNodes: FleetNode[];
  unmanagedCandidates: UnmanagedCandidate[];
  fleetSummary: FleetSummary | null;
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
  adoptCandidate: (candidateId: string) => Promise<boolean>;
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
  selectedBrands: Record<string, string>;
  selectedVersions: Record<string, string>;
  submitting: Record<string, boolean>;
  errors: Record<string, string>;
  changelogCache: Record<string, string>;

  setSelectedBrand: (key: string, brand: string) => void;
  setSelectedVersion: (key: string, version: string) => void;
  flashNode: (node: FleetNode) => Promise<void>;
  flashEntity: (entityId: string, targetBrand: string, targetVersion: string) => Promise<void>;
  rollbackNode: (nodeIdOrEntryId: string) => Promise<boolean>;
  dismissRollbackAlert: (nodeIdOrEntryId: string) => Promise<boolean>;
  cancelFlash: (nodeIdOrEntryId: string) => Promise<boolean>;
  batchFlash: (targetVersion?: string, targetBrand?: string, nodeIds?: string[]) => Promise<void>;
  getReleaseNotes: (version?: string, brand?: string) => Promise<string | null>;
}

export interface TerminalSlice {
  subscribeTerminal: (
    entryId: string,
    onLine: (line: TerminalLine) => void,
    onHistory?: (lines: TerminalLine[]) => void,
    onState?: (state: TerminalState, detail?: string) => void
  ) => Promise<() => void>;
  sendTerminalData: (entryId: string, data: string) => Promise<boolean>;
}

export interface UISlice {
  expandedNodes: Set<string>;
  searchQuery: string;
  filterStatus: FilterStatus;
  activeModal: ActiveModalState;
  mockAllUpdatesAvailable: boolean;

  setSearchQuery: (query: string) => void;
  setFilterStatus: (filter: FilterStatus) => void;
  toggleAccordion: (nodeId: string) => void;
  expandAll: () => void;
  collapseAll: () => void;
  setActiveModal: (type: ModalType, node?: FleetNode | null, targetVersion?: string) => void;
  toggleMockAllUpdates: () => void;
}

export interface RootStore extends FleetSlice, FirmwareSlice, TerminalSlice, UISlice {
  hass: HomeAssistant | null;
  setHass: (hass: HomeAssistant) => void;
}
