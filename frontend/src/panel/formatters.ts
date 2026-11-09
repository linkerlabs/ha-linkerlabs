/**
 * Format uptime seconds into human-readable compact duration (e.g. "3d 4h" or "2h 15m").
 */
export function formatUptime(secondsStr: string): string {
  const totalSecs = parseInt(secondsStr, 10);
  if (isNaN(totalSecs)) return secondsStr;
  const hrs = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  if (hrs > 24) {
    const days = Math.floor(hrs / 24);
    return `${days}d ${hrs % 24}h`;
  }
  return `${hrs}h ${mins}m`;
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
  return map[brand.toLowerCase()] || brand.toUpperCase();
}
