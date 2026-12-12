export type FlashStatus = "verified" | "verifying" | "rolled_back" | "degraded";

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
export type AuthenticityStatus = "verified" | "invalid" | "unsigned" | "unknown_key" | "unknown";
export interface Authenticity {
  status: AuthenticityStatus;
  label: string;
}

export type NodeHealth =
  | "key_problem"
  | "securing"
  | "offline"
  | "updating"
  | "maintenance"
  | "verifying"
  | "identifying"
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
  | "safe_recovery"
  | "key_removed"
  | "key_needed"
  | "key_prompt";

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

/* ---------------- Process failures: 1:1 with custom_components/linkerlabs/failures.py ---------------- */

/** The long-running processes whose failures are tracked per node. */
export type ProcessKind = "ota" | "action" | "recipe" | "setup";

/** Why a process failed. Every code has wording in `features/devices/copy.ts`. */
export type FailureCode =
  | "offline"
  | "connect_failed"
  | "connection_lost"
  | "timeout"
  | "board_rejected"
  | "checksum_mismatch"
  | "auth_failed"
  | "wrong_key"
  | "encryption_not_offered"
  | "encryption_unsupported"
  | "file_not_found"
  | "download_failed"
  | "no_release"
  | "not_available"
  | "board_unreachable"
  | "verification_failed"
  | "trial_active"
  | "slot_not_bootable"
  | "image_verify_failed"
  | "image_rejected"
  | "board_ota_error"
  | "unknown";

export interface ProcessFailure {
  process: ProcessKind;
  code: FailureCode;
  /** Machine stage the process was in (e.g. "transfer"); null when not reported. */
  stage: string | null;
  /** Progress reached (0-100) when it failed; null when the process has no progress. */
  progress: number | null;
  /** ISO timestamp. */
  at: string;
  /** The adapter's own short reason code (`ota_failed.reason`, `ota_rejected.reason`); worded in `firmwareReasons.ts`. */
  reason: string | null;
  /** Technical text for the support report only; never rendered as UI wording. */
  detail: string | null;
}

export interface NodeUpdate {
  available: boolean;
  from_version: string | null;
  to_version: string | null;
  channel: string | null;
  changes: { version: string; notes: string }[];
}

export interface CatalogRelease {
  version: string;
  channel: ReleaseChannel | string;
  published_at: string | null;
  size_bytes: number;
  /** Short user-facing notes from the catalog, one point per line; empty when none were published. */
  notes: string;
}

/* ---------------- HVAC connection recipes (core/hvac_recipes.py) ---------------- */

export type Parity = "none" | "even" | "odd";

/** UART settings. In a recipe, only the fields that are present override the brand. */
export interface UartProfile {
  baud?: number;
  parity?: Parity;
  stop_bits?: 1 | 2;
  inv_rx?: boolean;
  inv_tx?: boolean;
}

export type RecipeField = keyof UartProfile;

/** Mirrors Python `RecipeState`. */
export type RecipeState = "idle" | "applying" | "awaiting_ac" | "completed" | "failed";

/** Mirrors Python `RecipeBlock`. */
export type RecipeBlock = "needs_firmware" | "needs_format_support";

export interface CatalogRecipe {
  id: string;
  name: string;
  models: string[];
  uart: UartProfile;
  notes: string;
  verified: boolean;
  requires_format_support: boolean;
}

export interface NodeRecipeOption extends CatalogRecipe {
  /** Backend-resolved: why this board can't take the recipe (null = it can). */
  blocked: RecipeBlock | null;
}

export interface ActiveRecipe {
  /** null = brand default (compiled profile). "custom" = user-built overrides. */
  id: string | null;
  source: "compiled" | "nvs";
  overrides: RecipeField[];
  /** Effective values the board is running. */
  uart: UartProfile;
}

export interface NodeRecipe {
  /** Firmware supports layered recipes (`recipe_caps` LAYERED). */
  supported: boolean;
  /** Firmware supports baud / format overrides (`recipe_caps` UART_FORMAT). */
  format_supported: boolean;
  /** null = not reported by this firmware. */
  active: ActiveRecipe | null;
  recipes: NodeRecipeOption[];
  /** Recipe ids whose models match the indoor model from Settings. */
  suggested: string[];
  state: RecipeState;
  /** null = brand default. */
  target_id: string | null;
  ac_response: AcResponse | null;
  can_revert: boolean;
  /** `recipe_changed.persisted`: false = applied live but not saved, lost at the next restart; null = not known. */
  persisted?: boolean | null;
}

/* ---------------- Setup state (core/node_setup.py, contract v3) ---------------- */

/** The board's durable, advisory onboarding bit. */
export type SetupStateValue = "virgin" | "configured";

/** Mirrors Python `SetupPhase`. */
export type SetupPhase = "idle" | "completing" | "resetting" | "failed";

export interface NodeSetup {
  /** False while the board has not stated a setup state (it has not booted yet). */
  supported: boolean;
  state: SetupStateValue | null;
  /** The board says `virgin`: the onboarding is offered. */
  needs_onboarding: boolean;
  phase: SetupPhase;
  /** "Factory reset" is disabled while the new image is on probation (the board refuses it). */
  can_reset_full: boolean;
}

/* ---------------- Support bundle (support/collector.py) ---------------- */

/** Mirrors Python `SupportPhase`. */
export type SupportPhase =
  | "restarting"
  | "capturing"
  | "reading"
  | "packaging"
  | "ready"
  | "failed"
  | "cancelled"
  | "expired";

export interface SupportFile {
  name: string;
  /** Uncompressed bytes. */
  size: number;
}

/** One diagnostics collection, as the backend pushes it on every change. */
export interface SupportJob {
  job_id: string;
  entry_id: string;
  phase: SupportPhase;
  /** The capture window that was asked for. */
  duration_s: number;
  /** The adapter is restarted before the recording, so it includes its startup. */
  restart_first: boolean;
  slices_done: number;
  slices_total: number;
  /** ISO times of the capture window (null until the adapter's log is connected). */
  capture_started_at: string | null;
  capture_ends_at: string | null;
  files: SupportFile[];
  size_bytes: number;
  filename: string | null;
  /** ISO time the finished file stops being kept. */
  expires_at: string | null;
  /** A `FailureCode` when the job failed. */
  error: FailureCode | null;
  /** The issue form that takes the zip. */
  issue_url: string;
  /** Signed, short-lived; present only while the file is ready. */
  download_url?: string;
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
  /** Compiled UART profile of this brand's firmware (null = not published). */
  uart: UartProfile | null;
  recipes: CatalogRecipe[];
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
  /** What the user typed for this adapter (Home Assistant's own rename); null = the default name. */
  custom_name?: string | null;
  /** Home Assistant's device id (the ESPHome device); null until the device exists. */
  device_id?: string | null;
  mac: string;
  clean_mac: string;
  mac_suffix: string;
  serial_number: string;
  host: string;
  ota_port: number;
  diag_port?: number;
  api_port?: number;
  /** Home Assistant's ESPHome entry holds a security key for this adapter. */
  has_security_key?: boolean;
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
  flash_status?: FlashStatus;
  /** The running image is on probation (not yet sealed): installs, reverts and restarts should wait. */
  trial_active: boolean;
  trial_remaining_s?: number | null;
  /** The 30 s probation passed without a commit: the adapter waits for Wi-Fi (up to 5 min), there is no countdown. */
  trial_extended?: boolean;
  /** The Wi-Fi verdict reached during the trial (`connected`, `no_evidence`, ...); null outside one. */
  wifi_gate?: string | null;
  fail_reason?: string | null;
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
  /** Firmware contract: "signed" | "unsigned" | "unknown_revision". The rest are legacy values. */
  identity_status?: "signed" | "unsigned" | "unknown_revision" | "genuine_calibrated" | "genuine_signed" | "bench_prototype" | "profile_mismatch";
  /** Did the LinkerLabs shop sign this board? Checked by Home Assistant against the published public key. */
  authenticity?: Authenticity;
  is_verbose_debug?: boolean;
  diagnostics?: Record<string, DiagnosticEntry>;
  advanced_telemetry?: Record<string, unknown>;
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
  /** HVAC connection recipe block (null when the backend has no recipe engine for this node). */
  recipe: NodeRecipe | null;
  /** Setup state and onboarding. */
  setup: NodeSetup;
  /** Other OTA slot + last firmware change; null until the board reports its `history`. */
  previous_firmware: PreviousFirmware | null;
  /** Latest failure per process; an entry stays until the process runs again or it is dismissed. */
  failures: Partial<Record<ProcessKind, ProcessFailure>>;
}

/* ---------------- Firmware history: 1:1 with custom_components/linkerlabs/core/node_history.py ---------------- */

export type PrevSlotStatus = "bootable" | "empty" | "invalid" | "condemned";

export type FirmwareChangeKind =
  | "none"
  | "rollback"
  | "revert"
  | "first_install"
  | "brand_switch"
  | "update"
  | "downgrade"
  | "rebuild";

/** The other OTA slot plus the last detected change. Every field is what the board reported, else null. */
export interface PreviousFirmware {
  slot: string | null;
  status: PrevSlotStatus | null;
  brand: string | null;
  version: string | null;
  commit: string | null;
  sha: string | null;
  /** Unix seconds. */
  built: number | null;
  official: boolean | null;
  last_change: FirmwareChangeKind | null;
  changed_from_brand: string | null;
  changed_from_version: string | null;
  changed_from_commit: string | null;
  changed_from_sha: string | null;
  recipe_cleared: boolean | null;
  /** Only a bootable other slot can be reverted to. */
  can_revert: boolean;
  /** Whether reverting switches the AC brand; null when either brand is unknown or the slot is not revertable. */
  revert_changes_brand: boolean | null;
}

/** Why Home Assistant expected a restart: 1:1 with `RestartCause` in core/restart_history.py. */
export type RestartCause = "restart" | "update" | "revert" | "factory_reset";

export interface RestartEntry {
  at: string;
  last_at: string;
  count: number;
  reason: string | null;
  cause: RestartCause | null;
  change: string | null;
  unexpected: boolean;
  version: string | null;
  boot_count: number | null;
  missed: number;
  ran_for_s: number | null;
  min_heap_kb: number | null;
  wifi_rssi: number | null;
}

export interface RestartHistory {
  since: string | null;
  entries: RestartEntry[];
}

/** Where an activity record comes from: 1:1 with `ActivitySource` in core/activity.py. */
export type ActivitySource = "presence" | "telemetry" | "firmware" | "ota" | "failure" | "adopt";

/** One short, payload-free record of what the integration did (core/activity.py). */
export interface ActivityEntry {
  first_at: string;
  at: string;
  /** How many times it happened in a row (identical records are counted, not repeated). */
  count: number;
  source: ActivitySource;
  event: string;
  fields: Record<string, string | number | boolean>;
}

/** How far a discovered board is: 1:1 with `CandidateStage` in core/models.py. */
export type CandidateStage = "esphome_pending" | "ready";

/** What an add attempt achieved: 1:1 with `AdoptOutcome` in core/adoption.py. */
export type AdoptOutcome = "added" | "waiting" | "needs_input" | "not_found" | "failed";

export interface UnmanagedCandidate {
  /** The ESPHome entry (`ready`) or the pending ESPHome flow (`esphome_pending`). */
  entry_id: string;
  title: string;
  /** Empty until the network address is known. */
  host: string;
  mac: string;
  brand: string;
  hw_rev?: string;
  stage: CandidateStage;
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
        flash_status?: FlashStatus;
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
        advanced_telemetry: Record<string, unknown>;
      };
    };

/** Why there is no diagnostic session (`net/diag_link.py`). */
export type DiagErrorCode =
  | "unreachable"
  | "refused"
  | "closed"
  | "key_required"
  | "no_key_on_board"
  | "wrong_key"
  | "handshake_failed"
  | "encryption_unsupported";
