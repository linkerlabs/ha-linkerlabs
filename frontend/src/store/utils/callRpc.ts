import type { HomeAssistant } from "@/core/types";
import { errorCode } from "@/core/utils";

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
    if (errorCode(err) === "unknown_command") {
      // Integration is not yet active or unlinked on Home Assistant backend
      console.debug(`WebSocket RPC endpoint [${msg.type}] not registered on backend.`);
    } else {
      console.error(`WebSocket RPC failed [${msg.type}]:`, err);
    }
    return null;
  }
}
