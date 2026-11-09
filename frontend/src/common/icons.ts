import { html, TemplateResult } from "lit";

/**
 * LinkerLabs official interlocking diamond loops brand logo.
 * Loop 1 (white): fill="currentColor" dynamically adapts to light/dark themes.
 * Loop 2 (cyan): fill="var(--primary-color, #0ea5e9)".
 */
export function brandLogoSvg(size = 32, className = ""): TemplateResult {
  return html`
    <svg
      class="${className}"
      viewBox="0 0 512 512"
      fill="none"
      style="width: ${size}px; height: ${size}px; flex-shrink: 0;"
    >
      <path
        d="M 199,108 L 51,255 L 199,403 L 346,256 L 292,201 L 263,230 L 288,256 L 200,344 L 110,256 L 198,167 L 219,186 L 248,157 Z"
        fill="currentColor"
      />
      <path
        d="M 312,108 L 165,255 L 219,310 L 248,281 L 223,255 L 311,167 L 401,255 L 313,344 L 292,325 L 263,354 L 312,403 L 460,255 Z"
        fill="var(--primary-color, #0ea5e9)"
      />
    </svg>
  `;
}

export function chevronSvg(expanded: boolean, className = ""): TemplateResult {
  return html`
    <svg
      class="chevron-icon ${expanded ? "expanded" : ""} ${className}"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fill-rule="evenodd"
        d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
        clip-rule="evenodd"
      />
    </svg>
  `;
}

export function refreshSpinnerSvg(spinning: boolean): TemplateResult {
  return html`
    <svg
      class="${spinning ? "spinning" : ""}"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  `;
}

export function lanUploadSvg(size = 18): TemplateResult {
  return html`
    <svg
      width="${size}"
      height="${size}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
      />
    </svg>
  `;
}

export function diagnosticsIconSvg(size = 14): TemplateResult {
  return html`
    <svg
      width="${size}"
      height="${size}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3"
      />
    </svg>
  `;
}

export function flashIconSvg(size = 14): TemplateResult {
  return html`
    <svg
      width="${size}"
      height="${size}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
      />
    </svg>
  `;
}

export function emptyHardwareSvg(size = 48): TemplateResult {
  return html`
    <svg
      style="width: ${size}px; height: ${size}px; color: var(--secondary-text-color);"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V5.25A2.25 2.25 0 0017.25 3H6.75A2.25 2.25 0 004.5 5.25v13.5A2.25 2.25 0 006.75 19.5z"
      />
    </svg>
  `;
}
