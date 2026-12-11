/**
 * Creates a reusable constructable CSSStyleSheet for Shadow DOM adoption.
 * Modern browsers (Chrome 73+, Firefox 101+, Safari 16.4+) parse this once in memory,
 * sharing it across all panel and card instances with zero DOM overhead.
 */
export function createAdoptedStylesheet(cssText: string): CSSStyleSheet {
  const sheet = new CSSStyleSheet();
  try {
    sheet.replaceSync(cssText);
  } catch (err) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", err);
  }
  return sheet;
}

/**
 * Adopts a constructable stylesheet into a target ShadowRoot,
 * falling back to an inline <style> tag if adoptedStyleSheets is unsupported.
 */
export function adoptStylesheet(shadowRoot: ShadowRoot, sheet: CSSStyleSheet, fallbackCss: string): void {
  if ("adoptedStyleSheets" in shadowRoot && Array.isArray(shadowRoot.adoptedStyleSheets)) {
    shadowRoot.adoptedStyleSheets = [...shadowRoot.adoptedStyleSheets, sheet];
  } else {
    const styleEl = document.createElement("style");
    styleEl.textContent = fallbackCss;
    shadowRoot.appendChild(styleEl);
  }
}
