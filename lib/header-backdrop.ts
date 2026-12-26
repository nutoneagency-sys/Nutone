export type HeaderBackdropTone = "none" | "light" | "dark";

interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

const IGNORED_IDS = new Set([
  "smooth-wrapper",
  "smooth-content",
  "main-content",
  "site-navigation-overlay",
]);

function parseRgba(value: string): RgbaColor | null {
  const match = value.match(
    /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i,
  );
  if (!match) return null;
  const r = Number.parseFloat(match[1]);
  const g = Number.parseFloat(match[2]);
  const b = Number.parseFloat(match[3]);
  const a = match[4] !== undefined ? Number.parseFloat(match[4]) : 1;
  if ([r, g, b, a].some(Number.isNaN)) return null;
  return { r, g, b, a };
}

function getRelativeLuminance(color: RgbaColor): number {
  return (0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b) / 255;
}

function isDarkHexColor(str: string): boolean {
  const matches = str.match(/#([0-9a-f]{3}|[0-9a-f]{6})\b/gi);
  if (!matches) return false;
  return matches.some((hex) => {
    const raw = hex.slice(1);
    const full =
      raw.length === 3
        ? raw
            .split("")
            .map((ch) => ch + ch)
            .join("")
        : raw;
    const r = Number.parseInt(full.slice(0, 2), 16);
    const g = Number.parseInt(full.slice(2, 4), 16);
    const b = Number.parseInt(full.slice(4, 6), 16);
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.42;
  });
}

function isDarkGradient(backgroundImage: string): boolean {
  if (!backgroundImage || backgroundImage === "none") return false;
  if (isDarkHexColor(backgroundImage)) return true;

  const rgbaMatches = backgroundImage.match(/rgba?\([^)]+\)/gi);
  if (!rgbaMatches) return false;
  return rgbaMatches.some((token) => {
    const color = parseRgba(token);
    return color !== null && color.a >= 0.45 && getRelativeLuminance(color) < 0.42;
  });
}

function rectsOverlap(a: DOMRect, b: DOMRect, pad = 2): boolean {
  return (
    a.right + pad >= b.left &&
    a.left - pad <= b.right &&
    a.bottom + pad >= b.top &&
    a.top - pad <= b.bottom
  );
}

function hasVisibleTextOverlap(el: Element, targetRect: DOMRect): boolean {
  for (const node of el.childNodes) {
    if (node.nodeType !== Node.TEXT_NODE) continue;
    if (!node.textContent || node.textContent.trim().length === 0) continue;

    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = range.getClientRects();
    for (const rect of rects) {
      if (rect.width > 0 && rect.height > 0 && rectsOverlap(rect, targetRect, 4)) {
        return true;
      }
    }
  }
  return false;
}

function isIgnoredElement(el: Element, headerEl: HTMLElement): boolean {
  if (el === document.documentElement || el === document.body) return true;
  if (el === headerEl || headerEl.contains(el)) return true;
  if (el.id && IGNORED_IDS.has(el.id)) return true;
  if (el.hasAttribute("data-header-backdrop-ignore")) return true;

  const style = window.getComputedStyle(el);
  if (style.visibility === "hidden" || Number.parseFloat(style.opacity) <= 0.02) {
    return true;
  }

  // Skip viewport-wide decorative canvas / ambient glow layers behind content.
  if (style.pointerEvents === "none") {
    const r = el.getBoundingClientRect();
    const isFullBleed =
      r.width >= window.innerWidth * 0.85 &&
      r.height >= window.innerHeight * 0.7;
    if (isFullBleed && el.getAttribute("aria-hidden") === "true") {
      return true;
    }
    if (
      el.tagName !== "IMG" &&
      el.tagName !== "VIDEO" &&
      el.tagName !== "SVG" &&
      el.getAttribute("aria-hidden") === "true" &&
      el.closest("section")
    ) {
      return true;
    }
  }

  return false;
}

function classifyElementTone(
  el: Element,
  targetRect: DOMRect,
): HeaderBackdropTone {
  const tag = el.tagName;
  if (tag === "SECTION" || tag === "MAIN" || tag === "FOOTER") {
    return "none";
  }

  const style = window.getComputedStyle(el);
  const bgColor = parseRgba(style.backgroundColor);

  if (bgColor && bgColor.a >= 0.08) {
    return getRelativeLuminance(bgColor) < 0.42 ? "dark" : "light";
  }

  if (style.backgroundImage !== "none") {
    if (el.classList.contains("nt-scroll-canvas")) {
      return "none";
    }
    return isDarkGradient(style.backgroundImage) ? "dark" : "light";
  }

  if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS") {
    return "light";
  }

  if (tag === "SVG" || tag === "svg") {
    const r = el.getBoundingClientRect();
    // Ignore huge decorative background SVGs.
    if (r.width < window.innerWidth * 0.55) {
      return "light";
    }
    return "none";
  }

  if (hasVisibleTextOverlap(el, targetRect)) {
    return "light";
  }

  return "none";
}

/**
 * Samples elements directly behind a fixed header control and reports whether
 * real content sits underneath (`none` | `light` | `dark`) so the control only
 * reveals a soft blur veil when overlapping content or dark cards.
 */
export function detectHeaderBackdropTone(
  controlEl: HTMLElement | null,
  headerEl: HTMLElement | null,
  isAtTop: boolean,
): HeaderBackdropTone {
  if (isAtTop || !controlEl || !headerEl || typeof document === "undefined") {
    return "none";
  }

  const rect = controlEl.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return "none";

  const sampleFractionsX = rect.width > 80 ? [0.1, 0.3, 0.5, 0.7, 0.9] : [0.25, 0.5, 0.75];
  const sampleFractionsY = [0.3, 0.5, 0.72];

  let sawLight = false;

  for (const fx of sampleFractionsX) {
    const x = Math.min(window.innerWidth - 1, Math.max(0, rect.left + rect.width * fx));
    for (const fy of sampleFractionsY) {
      const y = Math.min(window.innerHeight - 1, Math.max(0, rect.top + rect.height * fy));
      const stack = document.elementsFromPoint(x, y);

      for (const el of stack) {
        if (isIgnoredElement(el, headerEl)) continue;

        const tone = classifyElementTone(el, rect);
        if (tone === "dark") return "dark";
        if (tone === "light") {
          sawLight = true;
        }
      }
    }
  }

  return sawLight ? "light" : "none";
}
