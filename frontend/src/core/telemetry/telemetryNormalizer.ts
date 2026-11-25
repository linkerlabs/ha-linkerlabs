import { formatCommitSha } from "../utils/formatters";

/**
 * Authoritative ingestion-time telemetry normalizer.
 * Maps raw backend 3-tier payloads (Static, Ota, Live) into strictly typed SI units
 * with zero synthetic guessing or call-site defensive null assertions.
 */

export interface StaticTelemetry {
  identitySource?: string;
  hwSku?: string;
  mfgBatch?: string;
  identityCrc?: string;
  calVrefMv?: number;
  adcDivider?: number;
  boardRev?: string;
  flashSizeMb?: number;
  commitHash?: string;
}

export interface OtaTelemetry {
  runningSlot?: string;
  targetSlot?: string;
  otaState?: string;
  flashStatus?: "verified" | "verifying" | "rolled_back" | "degraded";
  rollbackReason?: string;
  revertedSlot?: string;
  attemptedVersion?: string;
}

export interface LiveTelemetry {
  supplyVoltage?: number;
  coldVoltage?: number;
  voltageDipMv?: number;
  powerFault?: boolean;
  brownouts?: number;
  internalTempC?: number;
  freeHeapKb?: number;
  minHeapKb?: number;
  cableDisconnected?: boolean;
  polarityReversed?: boolean;
  framingErrors?: number;
  parityErrors?: number;
  profileMismatch?: boolean;
  safeRecovery?: boolean;
  unstableBoots?: number;
  hvacLibVersion?: string;
  hvacDriver?: string;
  outdoorTempC?: number;
  compressorHz?: number;
  wifiRssi?: number;
  uptimeSeconds?: number;
}

export interface NormalizedTelemetry {
  static: StaticTelemetry;
  ota: OtaTelemetry;
  live: LiveTelemetry;
  raw: Record<string, any>;
}

/**
 * Coerce a raw value to a valid number, or return undefined.
 */
function toNum(val: unknown): number | undefined {
  if (val === null || val === undefined || val === "" || val === "unknown" || val === "nan") {
    return undefined;
  }
  const n = typeof val === "number" ? val : parseFloat(String(val));
  return isNaN(n) ? undefined : n;
}

/**
 * Coerce a raw value to a valid string, or return undefined.
 */
function toStr(val: unknown): string | undefined {
  if (val === null || val === undefined || val === "" || val === "unknown" || val === "None" || val === "—") {
    return undefined;
  }
  const s = String(val).trim();
  return s.length > 0 ? s : undefined;
}

/**
 * Ingestion-time normalizer: maps heterogeneous raw telemetry keys into authoritative typed structures.
 */
export function normalizeTelemetry(raw: Record<string, any> | undefined | null): NormalizedTelemetry {
  const data = raw || {};

  // 1. Static Silicon & Factory Calibration
  const commit = toStr(data.commit) || toStr(data.git_commit);
  const staticSlice: StaticTelemetry = {
    identitySource: toStr(data.identity_source),
    hwSku: toStr(data.hw_sku),
    mfgBatch: toStr(data.mfg_batch),
    identityCrc: toStr(data.identity_crc),
    calVrefMv: toNum(data.cal_vref) ?? toNum(data.cal_vref_mv),
    adcDivider: toNum(data.adc_divider),
    boardRev: toStr(data.board_rev) || toStr(data.hw_rev),
    flashSizeMb: toNum(data.flash_size_mb),
    commitHash: formatCommitSha(commit),
  };

  // 2. OTA Partition State
  const otaSlice: OtaTelemetry = {
    runningSlot: toStr(data.running_slot) || toStr(data.active_slot) || toStr(data.slot),
    targetSlot: toStr(data.target_slot),
    otaState: toStr(data.ota_state),
    flashStatus: data.flash_status as any,
    rollbackReason: toStr(data.reason) || toStr(data.rollback_reason),
    revertedSlot: toStr(data.reverted_slot),
    attemptedVersion: toStr(data.attempted_version),
  };

  // 3. Live Operation & Power
  // Canonicalize cold boot voltage: convert millivolts to volts once if necessary
  const rawColdV = toNum(data.cold_voltage);
  const rawColdMv = toNum(data.v_cold_mv);
  const coldVoltage = rawColdV !== undefined ? rawColdV : rawColdMv !== undefined ? rawColdMv / 1000 : undefined;

  const hvacLib = toStr(data.hvac_lib_version) || toStr(data.driver_lib);
  const hvacDriver = toStr(data.hvac_driver) || toStr(data.driver_name);

  const liveSlice: LiveTelemetry = {
    supplyVoltage: toNum(data.supply_voltage),
    coldVoltage,
    voltageDipMv: toNum(data.voltage_dip_mv),
    powerFault: typeof data.power_fault === "boolean" ? data.power_fault : undefined,
    brownouts: toNum(data.brownouts),
    internalTempC: toNum(data.internal_temp_c),
    freeHeapKb: toNum(data.free_heap_kb),
    minHeapKb: toNum(data.min_heap_kb),
    cableDisconnected: typeof data.cable_disconnected === "boolean" ? data.cable_disconnected : undefined,
    polarityReversed: typeof data.polarity_reversed === "boolean" ? data.polarity_reversed : undefined,
    framingErrors: toNum(data.framing_errors),
    parityErrors: toNum(data.parity_errors),
    profileMismatch: typeof data.profile_mismatch === "boolean" ? data.profile_mismatch : undefined,
    safeRecovery: typeof data.safe_recovery === "boolean" ? data.safe_recovery : undefined,
    unstableBoots: toNum(data.unstable_boots),
    hvacLibVersion: hvacLib,
    hvacDriver: hvacDriver,
    outdoorTempC: toNum(data.outdoor_temp_c),
    compressorHz: toNum(data.compressor_frequency),
    wifiRssi: toNum(data.wifi_rssi) ?? toNum(data.initial_rssi),
    uptimeSeconds: toNum(data.uptime_s),
  };

  return {
    static: staticSlice,
    ota: otaSlice,
    live: liveSlice,
    raw: data,
  };
}
