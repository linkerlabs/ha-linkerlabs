/**
 * Format uptime seconds into human-readable duration (e.g. "3d 4h 12m 30s" or "2h 15m 10s").
 */
export function formatUptime(secondsStr: string | number | null | undefined): string | null {
  if (secondsStr === null || secondsStr === undefined || secondsStr === "" || secondsStr === "unavailable" || secondsStr === "unknown") return null;
  const totalSecs = typeof secondsStr === "number" ? Math.floor(secondsStr) : parseInt(String(secondsStr), 10);
  if (isNaN(totalSecs) || totalSecs < 0) return null;

  const days = Math.floor(totalSecs / 86400);
  const hrs = Math.floor((totalSecs % 86400) / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;

  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hrs > 0 || days > 0) parts.push(`${hrs}h`);
  if (mins > 0 || hrs > 0 || days > 0) parts.push(`${mins}m`);
  parts.push(`${secs}s`);

  return parts.join(" ");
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
  raw: string | null;
  color: string;
}

/**
 * Calculate Wi-Fi dBm quality and signal classification.
 */
export function formatWifiSignal(signalDbm: string | number | null | undefined): WifiSignalInfo {
  if (signalDbm === null || signalDbm === undefined || signalDbm === "" || signalDbm === "unavailable" || signalDbm === "unknown") {
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
  }
  const rawStr = String(signalDbm);
  const dbm = typeof signalDbm === "number" ? signalDbm : parseInt(rawStr, 10);
  if (isNaN(dbm)) {
    return { bars: 0, label: "", raw: null, color: "text-ha-muted" };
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
 * Audit MCU power supply rail (3.3V) for hardware stability.
 */
export function getVoltageHealth(
  voltsInput: string | number | null | undefined,
  isFault?: boolean
): VoltageHealthInfo {
  if (voltsInput === null || voltsInput === undefined || voltsInput === "" || voltsInput === "unavailable" || voltsInput === "unknown") {
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  }
  const v = typeof voltsInput === "number" ? voltsInput : parseFloat(String(voltsInput));
  if (isNaN(v)) {
    return { status: "normal", label: "", volts: null, badgeClass: "text-ha-muted" };
  }
  if (isFault) {
    return { status: "critical", label: "Fault", volts: v, badgeClass: "text-rose-400 font-bold" };
  }
  if (v >= 3.15 && v <= 3.45) {
    return { status: "normal", label: "OK", volts: v, badgeClass: "text-emerald-400 font-semibold" };
  }
  if (v >= 3.0 && v <= 3.6) {
    return { status: "warning", label: "Fault", volts: v, badgeClass: "text-rose-400 font-bold" };
  }
  if (v < 1.0) {
    return { status: "warning", label: "Bench", volts: v, badgeClass: "text-amber-400" };
  }
  return { status: "critical", label: "Fault", volts: v, badgeClass: "text-rose-400 font-bold" };
}

export interface FormatTimestampOptions {
  withRelative?: boolean;
  withDatePrefix?: boolean;
  fallback?: string | null;
}

/**
 * Format ISO telemetry timestamp according to Home Assistant's configured timezone and user profile locale.
 * Strictly respects hass.locale.time_format ("12" with AM/PM vs "24" hour clock).
 */
export function formatTelemetryTimestamp(
  isoStr?: string | null,
  hass?: any,
  options: FormatTimestampOptions = {}
): string | null {
  const { withRelative = false, withDatePrefix = false, fallback = null } = options;
  if (!isoStr) return fallback;

  try {
    const date = new Date(isoStr);
    if (isNaN(date.getTime())) return fallback || isoStr;

    const locale = hass?.locale;
    const timeZone = locale?.time_zone || hass?.config?.time_zone || undefined;
    const language = locale?.language || undefined;

    // Resolve 12h vs 24h clock based on Home Assistant User Profile setting
    // Note: Spec strictly forbids specifying BOTH hour12 and hourCycle in options
    const timeFormatSetting = locale?.time_format;
    const timeOptions: Intl.DateTimeFormatOptions = {
      timeZone,
      hour: timeFormatSetting === "12" ? "numeric" : "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };
    if (timeFormatSetting === "12") {
      timeOptions.hour12 = true;
    } else if (timeFormatSetting === "24") {
      timeOptions.hourCycle = "h23";
    }

    const timeFormatter = new Intl.DateTimeFormat(language, timeOptions);
    const timeStr = timeFormatter.format(date);

    const diffMs = Date.now() - date.getTime();
    const diffSecs = Math.max(0, Math.floor(diffMs / 1000));
    let relativeStr = "";
    if (diffSecs < 60) {
      relativeStr = "just now";
    } else if (diffSecs < 3600) {
      relativeStr = `${Math.floor(diffSecs / 60)}m ago`;
    } else if (diffSecs < 86400) {
      relativeStr = `${Math.floor(diffSecs / 3600)}h ago`;
    } else {
      relativeStr = `${Math.floor(diffSecs / 86400)}d ago`;
    }

    let prefix = "";
    if (withDatePrefix) {
      // Evaluate calendar day in Home Assistant's target timezone
      const dateFormatter = new Intl.DateTimeFormat(language, {
        timeZone,
        year: "numeric",
        month: "numeric",
        day: "numeric",
      });
      const dateParts = dateFormatter.format(date);
      const nowParts = dateFormatter.format(new Date());

      if (dateParts === nowParts) {
        prefix = "Today at ";
      } else {
        const yesterday = new Date(Date.now() - 86400000);
        const yesterdayParts = dateFormatter.format(yesterday);
        if (dateParts === yesterdayParts) {
          prefix = "Yesterday at ";
        } else {
          const shortDateFormatter = new Intl.DateTimeFormat(language, {
            timeZone,
            month: "short",
            day: "numeric",
          });
          prefix = `${shortDateFormatter.format(date)}, `;
        }
      }
    }

    const baseFormatted = `${prefix}${timeStr}`;
    if (withRelative) {
      return `${baseFormatted} (${relativeStr})`;
    }
    return baseFormatted;
  } catch {
    return fallback || isoStr;
  }
}

/**
 * Format raw byte counts into human-readable compact storage sizes (e.g. "1.42 MB" or "512 KB").
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Standardize Git commit SHA display across all telemetry sources.
 * Universally returns the leading 7 hex digits (Git standard short SHA).
 * Preserves the '-dirty' indicator if present (e.g. "a256932-dirty").
 * Strips git decorations (branch prefixes like 'main@', git describe 'g' prefix).
 */
export function formatCommitSha(raw: unknown): string | undefined {
  if (raw === null || raw === undefined) return undefined;
  let str = String(raw).trim();
  if (
    !str ||
    str === "unknown" ||
    str === "None" ||
    str === "—" ||
    str === "null" ||
    str === "undefined"
  ) {
    return undefined;
  }

  // 1. Detect and preserve -dirty flag
  const isDirty = /-dirty$/i.test(str);
  str = str.replace(/-dirty$/i, "");

  // 2. Strip branch prefix if present (e.g. "main@a256932-dirty" -> "a256932")
  if (str.includes("@")) {
    str = str.split("@").pop() || str;
  }

  // 3. Strip git describe tag prefix if present (e.g. "v1.0.0-4-g1234567" -> "1234567")
  const gitDescribeMatch = str.match(/-g([0-9a-fA-F]{7,40})/);
  if (gitDescribeMatch) {
    const sha = gitDescribeMatch[1].slice(0, 7).toLowerCase();
    return isDirty ? `${sha}-dirty` : sha;
  }

  // 4. Strip leading 'g' if present in git describe short sha (e.g. "g1234567" -> "1234567")
  if (/^g[0-9a-fA-F]{7,}$/i.test(str)) {
    str = str.slice(1);
  }

  // 5. Extract leading hex digits (standard Git 7-char short SHA)
  const hexMatch = str.match(/^[0-9a-fA-F]{7,}/);
  if (hexMatch) {
    const sha = hexMatch[0].slice(0, 7).toLowerCase();
    return isDirty ? `${sha}-dirty` : sha;
  }

  // If already exactly a short hex string between 4 and 7 chars
  if (/^[0-9a-fA-F]{4,7}$/.test(str)) {
    const sha = str.toLowerCase();
    return isDirty ? `${sha}-dirty` : sha;
  }

  return undefined;
}

/**
 * Format build/compilation timestamp from Unix epoch seconds or compile date string.
 */
export function formatBuildTime(rawTime: unknown, hass?: any): string | null {
  if (
    rawTime === null ||
    rawTime === undefined ||
    rawTime === "" ||
    rawTime === "unknown" ||
    rawTime === "—"
  ) {
    return null;
  }
  let isoStr: string | null = null;
  if (typeof rawTime === "number" && rawTime > 0) {
    const ms = rawTime < 1e11 ? rawTime * 1000 : rawTime;
    try {
      isoStr = new Date(ms).toISOString();
    } catch {
      return null;
    }
  } else if (typeof rawTime === "string") {
    const num = Number(rawTime);
    if (!isNaN(num) && num > 1e8) {
      const ms = num < 1e11 ? num * 1000 : num;
      try {
        isoStr = new Date(ms).toISOString();
      } catch {
        isoStr = rawTime;
      }
    } else {
      isoStr = rawTime;
    }
  }
  if (!isoStr) return null;
  const formatted = formatTelemetryTimestamp(isoStr, hass, {
    withDatePrefix: true,
  });
  if (formatted && formatted !== isoStr) {
    return formatted;
  }

  // Robust direct fallback if formatTelemetryTimestamp encountered issues
  try {
    const d = new Date(isoStr);
    if (!isNaN(d.getTime())) {
      return d.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
  } catch {
    // ignore
  }

  return String(rawTime);
}


