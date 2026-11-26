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
  buildTime?: number;
  isSigned?: boolean;
  officialBuild?: boolean;
  isCommunity?: boolean;
  channel?: string;
}

export interface OtaTelemetry {
  runningSlot?: string;
  targetSlot?: string;
  otaState?: string;
  flashStatus?: "verified" | "verifying" | "rolled_back" | "degraded";
  rollbackReason?: string;
  revertedSlot?: string;
  attemptedVersion?: string;
  officialBuild?: boolean;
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
  hvacOnline?: boolean;
  latencyMs?: number;
  framingErrors?: number;
  parityErrors?: number;
  fifoOverflows?: number;
  busStatus?: string;
  baud?: number;
  profileMismatch?: boolean;
  safeRecovery?: boolean;
  unstableBoots?: number;
  hvacLibVersion?: string;
  hvacDriver?: string;
  outdoorTempC?: number;
  compressorHz?: number;
  wifiRssi?: number;
  uptimeSeconds?: number;
  officialBuild?: boolean;
  isCommunity?: boolean;
  channel?: string;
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
 * Decode microcontroller identity_source enum:
 * 0 → "Unknown"
 * 1 → "eFuse OTP (Locked)"
 * 2 → "Bench Prototype (Factory Data Sector)"
 * 3 → "Unprovisioned Silicon"
 * Fallback: keep string as-is for backwards compatibility.
 */
export function decodeIdentitySource(val: unknown): string | undefined {
  if (val === null || val === undefined || val === "" || val === "unknown" || val === "—") {
    return undefined;
  }
  if (typeof val === "number" || (typeof val === "string" && /^\d+$/.test(val.trim()))) {
    const num = typeof val === "number" ? val : parseInt(val, 10);
    switch (num) {
      case 0:
        return "Unknown";
      case 1:
        return "eFuse OTP (Locked)";
      case 2:
        return "Bench Prototype (Factory Data Sector)";
      case 3:
        return "Unprovisioned Silicon";
      default:
        return "Unknown";
    }
  }
  return toStr(val);
}

/**
 * Decode microcontroller hw_sku enum:
 * 0 → "Unknown"
 * 1 → Derive from board_rev (e.g. OH-ESP32-R10 for "1.0", OH-ESP32-R11 for "1.1", or "OH-ESP32")
 * Fallback: keep string as-is for backwards compatibility.
 */
export function decodeHwSku(val: unknown, boardRev?: string | null): string | undefined {
  if (val === null || val === undefined || val === "" || val === "unknown" || val === "—") {
    return undefined;
  }
  if (typeof val === "number" || (typeof val === "string" && /^\d+$/.test(val.trim()))) {
    const num = typeof val === "number" ? val : parseInt(val, 10);
    switch (num) {
      case 0:
        return "Unknown";
      case 1: {
        if (!boardRev) return "OH-ESP32";
        // Convert "1.0" or "rev1_0" or "1.1" -> "OH-ESP32-R10", etc.
        const revClean = boardRev.replace(/[^0-9]/g, "");
        if (revClean.length >= 2) {
          return `OH-ESP32-R${revClean.slice(0, 2)}`;
        }
        if (revClean.length === 1) {
          return `OH-ESP32-R${revClean}0`;
        }
        return `OH-ESP32-${boardRev}`;
      }
      default:
        return "Unknown";
    }
  }
  return toStr(val);
}

/**
 * Ingestion-time normalizer: maps heterogeneous raw telemetry keys into authoritative typed structures.
 */
export function normalizeTelemetry(raw: Record<string, any> | undefined | null): NormalizedTelemetry {
  const data = raw || {};

  // 1. Static Silicon & Factory Calibration
  const boardRev = toStr(data.board_rev) || toStr(data.hw_rev);
  const identityStatus = toStr(data.identity_status);
  const isSigned = identityStatus === "genuine_calibrated";

  const commit = toStr(data.commit) || toStr(data.git_commit);
  const officialBuild =
    typeof data.official_build === "boolean"
      ? data.official_build
      : undefined;

  const isCommunity =
    officialBuild === false
      ? true
      : typeof data.is_community === "boolean"
      ? data.is_community
      : typeof data.community === "boolean"
      ? data.community
      : undefined;
  const channel = toStr(data.channel) ?? toStr(data.release_channel);

  const staticSlice: StaticTelemetry = {
    identitySource: decodeIdentitySource(data.identity_source),
    hwSku: decodeHwSku(data.hw_sku, boardRev),
    mfgBatch: toStr(data.mfg_batch),
    identityCrc: toStr(data.identity_crc),
    calVrefMv: toNum(data.cal_vref) ?? toNum(data.cal_vref_mv),
    adcDivider: toNum(data.adc_divider),
    boardRev,
    flashSizeMb: toNum(data.flash_size_mb),
    commitHash: formatCommitSha(commit),
    buildTime: toNum(data.build_time) ?? toNum(data.compile_time) ?? toNum(data.compilation_time),
    isSigned,
    officialBuild,
    isCommunity,
    channel,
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
    officialBuild,
  };

  // 3. Live Operation & Power
  // Canonicalize cold boot voltage: convert millivolts to volts once if necessary
  const rawColdV = toNum(data.cold_voltage);
  const rawColdMv = toNum(data.v_cold_mv);
  const coldVoltage = rawColdV !== undefined ? rawColdV : rawColdMv !== undefined ? rawColdMv / 1000 : undefined;

  const hvacLib = toStr(data.hvac_lib_version) || toStr(data.driver_lib);
  // Firmware key is `driver` (protocol recipe); `hvac_lib_version` is the upstream library tag.
  const hvacDriver = toStr(data.driver) || toStr(data.hvac_driver) || toStr(data.driver_name);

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
    hvacOnline: typeof data.hvac_online === "boolean" ? data.hvac_online : undefined,
    latencyMs: toNum(data.latency_ms),
    framingErrors: toNum(data.framing_errors),
    parityErrors: toNum(data.parity_errors),
    fifoOverflows: toNum(data.fifo_overflows),
    busStatus: toStr(data.bus_status),
    baud: toNum(data.baud),
    profileMismatch: typeof data.profile_mismatch === "boolean" ? data.profile_mismatch : undefined,
    safeRecovery: typeof data.safe_recovery === "boolean" ? data.safe_recovery : undefined,
    unstableBoots: toNum(data.unstable_boots),
    hvacLibVersion: hvacLib,
    hvacDriver: hvacDriver,
    outdoorTempC: toNum(data.outdoor_temp_c),
    compressorHz: toNum(data.compressor_frequency),
    wifiRssi: toNum(data.wifi_rssi) ?? toNum(data.initial_rssi),
    uptimeSeconds: toNum(data.uptime_s),
    officialBuild,
    isCommunity,
    channel,
  };

  return {
    static: staticSlice,
    ota: otaSlice,
    live: liveSlice,
    raw: data,
  };
}
