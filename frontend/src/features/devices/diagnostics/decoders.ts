/**
 * Decoders for the firmware's numeric identity fields (openhvac_core telemetry_dispatcher.h).
 * Anything the board did not report, or a code we cannot name, returns undefined, which the
 * Diagnostics tab renders as "—" (no client-side guessing).
 */

const UNREPORTED = new Set(["", "unknown", "—"]);

function asCode(val: unknown): number | null {
  if (typeof val === "number") return val;
  if (typeof val === "string" && /^\d+$/.test(val.trim())) return parseInt(val, 10);
  return null;
}

function asText(val: unknown): string | undefined {
  if (val === null || val === undefined) return undefined;
  const s = String(val).trim();
  return UNREPORTED.has(s) ? undefined : s;
}

const IDENTITY_SOURCE: Record<number, string> = {
  0: "Unknown",
  1: "eFuse (locked)",
  2: "Factory data",
  3: "Unprovisioned",
};

/** identity_source enum -> label. A string is shown as reported. */
export function decodeIdentitySource(val: unknown): string | undefined {
  const code = asCode(val);
  if (code !== null) return IDENTITY_SOURCE[code];
  return asText(val);
}

/** hw_sku: only a SKU string the board reports is shown; a bare numeric code carries no name. */
export function decodeHwSku(val: unknown): string | undefined {
  if (asCode(val) !== null) return undefined;
  return asText(val);
}
