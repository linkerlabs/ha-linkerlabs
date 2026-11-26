import type { NormalizedTelemetry } from "@/core/telemetry/telemetryNormalizer";

export interface DiagnosticEntry {
  entity_id: string;
  name: string;
  state: string;
  unit?: string;
  device_class?: string;
  domain: string;
  category?: string | null;
}

export interface BrandDescriptor {
  key: string;
  label: string;
  port?: string;
}

export interface ReleaseInfo {
  tag: string;
  version: string;
  brand: string | null;
  is_prerelease: boolean;
  prerelease_stage?: string | null;
  channel?: "release" | "stable" | "prerelease" | "community" | string;
  is_community?: boolean;
  scope: "brand" | "global" | "unknown" | string;
  name?: string;
}

export type PresenceState =
  | "online"
  | "unresponsive"
  | "reconnecting"
  | "offline";

export type TelemetryState = "off" | "eco" | "real";

export type OtaState =
  | "idle"
  | "preflight"
  | "downloading"
  | "verifying"
  | "flashing"
  | "rebooting"
  | "verifying_slot"
  | "awaiting_ac"
  | "completed"
  | "failed";

// ---------------------------------------------------------------------------
// Authoritative UI contract — 1:1 with custom_components/linkerlabs/core/node_health.py
// ---------------------------------------------------------------------------

/** Single resolved health state per node (backend priority order, first match wins). */
export type NodeHealth =
  | "offline"
  | "updating"
  | "maintenance"
  | "verifying"
  | "not_configured"
  | "rolled_back"
  | "safe_recovery"
  | "fault"
  | "no_ac_response"
  | "update_available"
  | "ok";

export type HealthReasonCode =
  | "power_fault"
  | "polarity_reversed"
  | "cable_disconnected"
  | "bus_silent"
  | "rolled_back"
  | "safe_recovery";

export type HealthSeverity = "info" | "warn" | "fault";

export interface HealthReason {
  code: HealthReasonCode;
  severity: HealthSeverity;
  params: Record<string, string | number | boolean>;
}

/** Release track ("Stable" / "Early access" in the UI). */
export type ReleaseChannel = "stable" | "prerelease";

export type TrackState = "available" | "early_access_only" | "no_releases";

export type AcResponse = "ok" | "none";

export interface NodeUpdate {
  available: boolean;
  from_version: string | null;
  to_version: string | null;
  channel: string | null;
}

export interface CatalogRelease {
  version: string;
  channel: ReleaseChannel | string;
  published_at: string | null;
  size_bytes: number;
}

export interface CatalogBrand {
  key: string;
  brand_name: string;
  protocol_port: string;
  stable: CatalogRelease | null;
  prerelease: CatalogRelease | null;
  history: CatalogRelease[];
  /** Backend-resolved install target per track (null = nothing installable on that track). */
  targets: Record<ReleaseChannel, CatalogRelease | null>;
}

export interface FirmwareCatalog {
  brands: CatalogBrand[];
  generated_at: string | null;
}

export type ActionState =
  | "idle"
  | "restarting"
  | "rolling_back"
  | "rebooting"
  | "verifying"
  | "completed"
  | "failed";

export interface RollbackAlert {
  active: boolean;
  reverted_slot?: string;
  attempted_version?: string;
  reason?: string;
  timestamp?: string;
  dismissed_at?: string;
}

export interface FleetNode {
  entry_id: string;
  node_id: string;
  name: string;
  area: string | null;
  mac: string;
  clean_mac: string;
  mac_suffix: string;
  serial_number: string;
  host: string;
  ota_port: number;
  diag_port?: number;
  api_port?: number;
  model: string | null;
  board_rev: string | null;
  brand: string | null;
  target_brand: string | null;
  installed_version: string | null;
  latest_version: string | null;
  latest_stable_version?: string | null;
  latest_release_info?: ReleaseInfo | null;
  active_slot: string | null;
  available_brands: string[];
  available_brand_descriptors?: BrandDescriptor[];
  available_versions: string[];
  brand_available_versions?: Record<string, string[]>;
  is_online?: boolean;
  presence_state?: PresenceState;
  telemetry_state?: TelemetryState;
  is_focused?: boolean;
  effective_interval_s?: number;
  last_seen?: string | null;
  last_seen_formatted?: string | null;
  last_seen_time?: string | null;
  ota_in_progress: boolean;
  ota_state?: OtaState;
  ota_progress: number;
  action_in_progress?: boolean;
  action_state?: ActionState;
  action_progress?: number;
  status_message: string;
  flash_status?: "verified" | "verifying" | "rolled_back" | "degraded";
  trial_remaining_s?: number;
  fail_reason?: string;
  bus_status?:
    | "boot_grace"
    | "synced"
    | "cable_disconnected"
    | "polarity_inverted"
    | "polarity_healed"
    | "noisy"
    | "parity_error"
    | "protocol_mismatch"
    | "safe_recovery"
    | string;
  channel?: "release" | "stable" | "prerelease" | "community" | string;
  official_build?: boolean;
  is_community?: boolean;
  is_prerelease?: boolean;
  power_status?: "nominal" | "rf_sag_warning" | "brownout_risk";
  identity_status?: "genuine_calibrated" | "genuine_signed" | "bench_prototype" | "profile_mismatch";
  is_verbose_debug?: boolean;
  diagnostics?: Record<string, DiagnosticEntry>;
  advanced_telemetry?: Record<string, any>;
  telemetry?: NormalizedTelemetry;
  custom_notes?: string;
  indoor_model?: string;
  outdoor_model?: string;
  location_tag?: string;
  rollback_alert?: RollbackAlert;
  has_rollback_alert?: boolean;
  // --- Authoritative UI contract (rendered verbatim) ---
  health: NodeHealth;
  health_reasons: HealthReason[];
  track: ReleaseChannel | null;
  track_override: ReleaseChannel | null;
  track_state: TrackState | null;
  update: NodeUpdate | null;
  ac_response: AcResponse | null;
}

export interface UnmanagedCandidate {
  entry_id: string;
  title: string;
  host: string;
  mac: string;
  brand: string;
  hw_rev?: string;
}

export interface FleetSummary {
  total_nodes: number;
  online_nodes: number;
  offline_nodes: number;
  flashing_nodes: number;
  outdated_nodes: number;
  has_stable_release?: boolean;
  latest_stable_version?: string | null;
  stable_brand_versions?: Record<string, string>;
  latest_version?: string;
  global_latest_version?: string;
  brand_versions?: Record<string, string>;
  brand_updates_available?: string[];
  fleet_status?: "all_current" | "updates_available" | string;
  channel?: "stable" | "prerelease" | string;
  available_versions?: string[];
  brands: Record<string, number>;
  health_counts: Record<NodeHealth, number>;
  updatable_node_ids: string[];
}

export interface FleetResponse {
  product: string;
  fleet_count: number;
  managed_nodes: FleetNode[];
  unmanaged_candidates: UnmanagedCandidate[];
  summary?: FleetSummary;
  catalog?: FirmwareCatalog;
}

export type FleetWebSocketEvent =
  | {
      event: "snapshot" | "fleet_updated";
      data: FleetResponse;
      managed_nodes?: FleetNode[];
      unmanaged_candidates?: UnmanagedCandidate[];
    }
  | {
      event: "ota_progress";
      data: {
        node_id: string;
        entry_id: string;
        in_progress: boolean;
        state?: OtaState;
        progress: number;
        status: string;
        flash_status?: string;
        ac_response?: AcResponse | null;
      };
    }
  | {
      event: "action_progress";
      data: {
        node_id: string;
        entry_id: string;
        in_progress: boolean;
        state: ActionState;
        progress: number;
        status: string;
      };
    }
  | {
      event: "node_status";
      data: {
        node_id: string;
        entry_id: string;
        is_online: boolean;
        latency_ms?: number;
      };
    }
  | {
      event: "node_registered";
      data: {
        node: FleetNode;
      };
    }
  | {
      event: "node_unregistered";
      data: {
        entry_id: string;
        node_id: string;
      };
    }
  | {
      event: "node_updated";
      data: {
        node: FleetNode;
      };
    }
  | {
      event: "candidates_updated";
      data: {
        candidates: UnmanagedCandidate[];
      };
    }
  | {
      event: "telemetry_updated";
      data: {
        node_id: string;
        entry_id: string;
        advanced_telemetry: Record<string, any>;
      };
    };
