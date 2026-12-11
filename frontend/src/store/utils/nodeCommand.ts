import type { RootStore } from "../slices/types";

/**
 * A node command that returns at once (recipes, setup): the backend validates it now and runs it in the
 * background, progress arrives via `node_updated`. Resolves to an error message or null.
 */
export async function sendNodeCommand(get: () => RootStore, msg: Record<string, unknown>): Promise<string | null> {
  const { hass, fetchFleet } = get();
  if (!hass?.connection) return "Not connected to Home Assistant";
  try {
    await hass.connection.sendMessagePromise(msg);
    await fetchFleet(true);
    return null;
  } catch (err: unknown) {
    const e = err as { message?: string };
    return e?.message || String(err);
  }
}
