/**
 * Format uptime seconds into human-readable compact duration (e.g. "3d 4h" or "2h 15m").
 */
export function formatUptime(secondsStr: string | number | null | undefined): string {
  if (secondsStr === null || secondsStr === undefined || secondsStr === "" || secondsStr === "unavailable" || secondsStr === "unknown") return "—";
  const totalSecs = typeof secondsStr === "number" ? secondsStr : parseInt(String(secondsStr), 10);
  if (isNaN(totalSecs)) return "—";
  const hrs = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  if (hrs > 24) {
    const days = Math.floor(hrs / 24);
    return `${days}d ${hrs % 24}h`;
  }
  return `${hrs}h ${mins}m`;
}

/**
 * Robust SemVer comparison that normalizes leading 'v' and decorations.
 * Returns true strictly when an update is actually available.
 */
export function isVersionOutdated(
  installed?: string | null,
  latest?: string | null
): boolean {
  if (!installed || !latest) return false;
  const cleanInst = installed.replace(/^v/, "").split("(")[0].trim();
  const cleanLat = latest.replace(/^v/, "").split("(")[0].trim();
  if (!cleanInst || !cleanLat || cleanInst === "unknown" || cleanLat === "unknown") {
    return false;
  }
  // If installed is the ESPHome compiler date (e.g. 2024.x, 2026.x), do not treat as semver mismatch
  if (cleanInst.startsWith("202")) {
    return false;
  }
  return cleanInst !== cleanLat;
}

/**
 * Return friendly commercial label for HVAC protocol engine brand keys.
 */
export function getFriendlyBrand(brand: string): string {
  const map: Record<string, string> = {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)",
  };
  return (
    map[brand.toLowerCase()] ||
    brand
      .replace(/_/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

export interface WifiSignalInfo {
  bars: number;
  label: string;
  raw: string;
  color: string;
}

/**
 * Calculate Wi-Fi dBm quality and signal classification.
 */
export function formatWifiSignal(signalDbm: string | number | null | undefined): WifiSignalInfo {
  if (signalDbm === null || signalDbm === undefined || signalDbm === "" || signalDbm === "unavailable" || signalDbm === "unknown") {
    return { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" };
  }
  const rawStr = String(signalDbm);
  const dbm = typeof signalDbm === "number" ? signalDbm : parseInt(rawStr, 10);
  if (isNaN(dbm)) {
    return { bars: 0, label: "Offline", raw: "—", color: "text-ha-muted" };
  }
  if (dbm >= -60) return { bars: 4, label: `${dbm} dBm (Excellent)`, raw: `${dbm} dBm`, color: "text-emerald-400" };
  if (dbm >= -70) return { bars: 3, label: `${dbm} dBm (Good)`, raw: `${dbm} dBm`, color: "text-emerald-400" };
  if (dbm >= -80) return { bars: 2, label: `${dbm} dBm (Fair)`, raw: `${dbm} dBm`, color: "text-amber-400" };
  return { bars: 1, label: `${dbm} dBm (Weak)`, raw: `${dbm} dBm`, color: "text-rose-400" };
}

export interface VoltageHealthInfo {
  status: "normal" | "warning" | "critical";
  label: string;
  volts: number | null;
  badgeClass: string;
}

/**
 * Audit 3.3V power supply rail for hardware stability.
 */
export function getVoltageHealth(
  voltsInput: string | number | null | undefined,
  isFault?: boolean
): VoltageHealthInfo {
  if (voltsInput === null || voltsInput === undefined || voltsInput === "" || voltsInput === "unavailable" || voltsInput === "unknown") {
    return { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" };
  }
  const v = typeof voltsInput === "number" ? voltsInput : parseFloat(String(voltsInput));
  if (isNaN(v)) {
    return { status: "normal", label: "Offline", volts: null, badgeClass: "text-ha-muted" };
  }
  if (v >= 3.15 && v <= 3.45) {
    return { status: "normal", label: `${v.toFixed(2)}V`, volts: v, badgeClass: "text-emerald-400" };
  }
  if (v >= 3.0 && v <= 3.6) {
    return { status: "warning", label: `${v.toFixed(2)}V (Marginal)`, volts: v, badgeClass: "text-amber-400" };
  }
  if (isFault === false && v < 1.0) {
    return { status: "warning", label: `${v.toFixed(2)}V (Bench)`, volts: v, badgeClass: "text-amber-400" };
  }
  return { status: "critical", label: `${v.toFixed(2)}V (Fault)`, volts: v, badgeClass: "text-rose-400 font-bold" };
}
