/** Largest firmware upload this integration accepts (a full OTA slot); a proxy in front of Home Assistant needs room for it. */
export const PROXY_BODY_LIMIT_HINT = "4 MB";

/**
 * Wording for an upload the server refused WITHOUT a JSON body of ours (a JSON reply carries its own message).
 * A plain-HTML 413 comes from something in front of Home Assistant: every OTA image is just over a 1 MiB
 * default body limit (nginx and most reverse proxies), and the request never reaches the integration.
 */
export function uploadRejectionMessage(status: number): string {
  if (status === 413) {
    return `A proxy in front of Home Assistant refused the upload because the file is too large for it (HTTP 413). Raise its request body limit to at least ${PROXY_BODY_LIMIT_HINT} (nginx: client_max_body_size), or open Home Assistant directly by its IP address and try again.`;
  }
  if (status === 401) {
    return "Home Assistant no longer accepts this session. Reload the page and try again.";
  }
  return `Server upload rejected with HTTP ${status}`;
}
