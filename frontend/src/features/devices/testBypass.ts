/**
 * Hardware-test switch. True only in a build made with `OPENHVAC_TEST_BYPASS=1 npm run build`.
 * It lifts the panel's own guards (trial hold, "other slot not bootable") on install-from-file and
 * revert so the board's refusals (`slot_swap_refused`, image verification) can be exercised.
 * Never ship a bundle built with it: the default build compiles this to `false`.
 */
export const TEST_BYPASS_GUARDS: boolean = __TEST_BYPASS_GUARDS__;

export const TEST_BYPASS_HINT = "Test build: panel guards are off, the board decides.";

/** Marker the deploy script looks for in the bundle; keep it in sync with scripts/deploy.py. */
export const TEST_BYPASS_MARKER = "OPENHVAC_TEST_BYPASS_ACTIVE";

/** What still holds a control back in a bypass build (only reachability), spelled out for the tester. */
export function bypassStatus(online: boolean): string {
  return `${TEST_BYPASS_HINT} [${TEST_BYPASS_MARKER}] ${online ? "Adapter online." : "Adapter OFFLINE: controls stay disabled."}`;
}
