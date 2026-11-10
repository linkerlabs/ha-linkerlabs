import type { HomeAssistant } from "@/common/types";

/**
 * Generic typed WebSocket RPC helper.
 * Manages connection validation and unified error logging.
 */
export async function callRpc<T = unknown>(
  hass: HomeAssistant | null,
  msg: Record<string, unknown>
): Promise<T | null> {
  if (!hass?.connection) return null;
  try {
    return await hass.connection.sendMessagePromise<T>(msg);
  } catch (err) {
    console.error(`WebSocket RPC failed [${msg.type}]:`, err);
    return null;
  }
}
