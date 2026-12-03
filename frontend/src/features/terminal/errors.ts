import type { DiagErrorCode } from "@/features/fleet/types";

const DIAG_ERROR_TEXT: Record<DiagErrorCode, string> = {
  unreachable: "The adapter did not answer on its diagnostic port. Check that it is powered and on the network.",
  refused: "Diagnostics are off: the adapter closes the port while it is in safe recovery.",
  closed: "The adapter hung up before the session started. It may still be starting; try again in a moment.",
  key_required:
    "This adapter has a security key that Home Assistant does not hold. Open the ESPHome integration and give it the key.",
  no_key_on_board:
    "Home Assistant holds a key but the adapter has none (it may have been reset). Answer the prompt in the ESPHome integration.",
  wrong_key: "The adapter rejected the key stored in the ESPHome integration. Re-enter the key there.",
  handshake_failed: "The encrypted diagnostic session could not be set up. Collect diagnostics and report it.",
  encryption_unsupported: "This Home Assistant cannot open an encrypted diagnostic session. Update Home Assistant.",
};

/** What to tell the user: our wording for a known code, otherwise the backend's own text. */
export function diagErrorText(code: string | undefined, detail: string | undefined): string {
  if (code && Object.prototype.hasOwnProperty.call(DIAG_ERROR_TEXT, code)) {
    return DIAG_ERROR_TEXT[code as DiagErrorCode];
  }
  return detail || "The diagnostic session could not be opened.";
}
