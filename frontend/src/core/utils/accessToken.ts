import type { HomeAssistantAuth } from "@/core/types";

/** Refresh a little before the token runs out, so a request that takes a moment is never sent with a dying one. */
const REFRESH_MARGIN_MS = 60_000;

/**
 * A Bearer token that is valid now, for the few requests that cannot use the websocket (a file upload).
 *
 * Home Assistant access tokens last 30 minutes and the panel stays open for hours, so the token captured when the page loaded
 * is often dead. The session object refreshes it on request; `force` refreshes even when it still looks valid (after a 401).
 * If refreshing fails, the current token is returned and the server's answer says whether it still works.
 */
export async function freshAccessToken(
  auth: HomeAssistantAuth | undefined,
  options: { force?: boolean; now?: number } = {}
): Promise<string> {
  if (!auth) return "";
  const now = options.now ?? Date.now();
  const expires = auth.data?.expires;
  const dying = auth.expired === true || (typeof expires === "number" && expires - now < REFRESH_MARGIN_MS);
  if ((options.force || dying) && typeof auth.refreshAccessToken === "function") {
    try {
      await auth.refreshAccessToken();
    } catch {
      /* fall through with the token we have */
    }
  }
  return auth.accessToken || auth.data?.access_token || "";
}
