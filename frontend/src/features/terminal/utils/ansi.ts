/**
 * Lightweight, zero-dependency ANSI escape sequence parser and sanitizer.
 *
 * Handles both standard ASCII ESC codes (\u001b[...m) and unescaped SGR sequences ([...m)
 * streamed by ESPHome/ESP-IDF logger implementations over TCP sockets.
 */

export interface AnsiToken {
  text: string;
  className: string;
}

/**
 * Standard SGR color code map to Tailwind / Theme utility classes.
 */
const SGR_COLOR_MAP: Record<number, string> = {
  // Standard Foreground
  30: "text-slate-500", // Black / Dark Gray
  31: "text-rose-400 font-medium", // Red
  32: "text-emerald-400", // Green
  33: "text-amber-400", // Yellow
  34: "text-sky-400", // Blue
  35: "text-purple-400", // Magenta
  36: "text-cyan-400", // Cyan
  37: "text-slate-200", // White
  // Bright Foreground
  90: "text-slate-400", // Bright Black (Gray)
  91: "text-rose-300 font-semibold", // Bright Red
  92: "text-emerald-300", // Bright Green
  93: "text-amber-300", // Bright Yellow
  94: "text-sky-300", // Bright Blue
  95: "text-purple-300", // Bright Magenta
  96: "text-cyan-300", // Bright Cyan
  97: "text-white font-semibold", // Bright White
};

/**
 * Regex matching ANSI SGR escape sequences.
 * Matches both standard \u001b[...m and loose bracketed [...m codes if ESC byte was stripped.
 */
const ANSI_REGEX = /(?:\u001b\[|(?<=\s|^|\(|\[)\[)(\d{1,2}(?:;\d{1,2})*)m/g;

/**
 * Strips all ANSI SGR formatting codes from a string for clean clipboard copying or text export.
 */
export function stripAnsi(text: string): string {
  if (!text) return "";
  return text.replace(ANSI_REGEX, "");
}

/**
 * Parses a raw line containing ANSI escape sequences into styled tokens.
 * Falls back to default color if no ANSI codes are present.
 */
export function parseAnsiLine(rawText: string, defaultClass = "text-ha-text"): AnsiToken[] {
  if (!rawText) return [];

  // Fast path: if no bracketed 'm' code pattern exists, return single token
  if (!rawText.includes("m") || !/\[\d/.test(rawText)) {
    return [{ text: rawText, className: defaultClass }];
  }

  const tokens: AnsiToken[] = [];
  let currentClass = defaultClass;
  let isBold = false;
  let lastIndex = 0;

  // Reset regex state
  ANSI_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = ANSI_REGEX.exec(rawText)) !== null) {
    const textChunk = rawText.slice(lastIndex, match.index);
    if (textChunk.length > 0) {
      tokens.push({
        text: textChunk,
        className: currentClass + (isBold ? " font-bold" : ""),
      });
    }

    // Process SGR codes (e.g. "0;32" or "1;31" or "0")
    const codeStr = match[1];
    const codes = codeStr.split(";").map((c) => parseInt(c, 10));

    for (const code of codes) {
      if (code === 0) {
        // Reset
        currentClass = defaultClass;
        isBold = false;
      } else if (code === 1) {
        // Bold
        isBold = true;
      } else if (code === 2) {
        // Dim
        currentClass = "text-ha-muted";
      } else if (SGR_COLOR_MAP[code]) {
        currentClass = SGR_COLOR_MAP[code];
      }
    }

    lastIndex = ANSI_REGEX.lastIndex;
  }

  // Push remaining tail chunk
  if (lastIndex < rawText.length) {
    tokens.push({
      text: rawText.slice(lastIndex),
      className: currentClass + (isBold ? " font-bold" : ""),
    });
  }

  return tokens.length > 0 ? tokens : [{ text: rawText, className: defaultClass }];
}
