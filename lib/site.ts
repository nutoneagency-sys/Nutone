const PLACEHOLDER_SITE_URL = "https://example.com";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return PLACEHOLDER_SITE_URL;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return PLACEHOLDER_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return PLACEHOLDER_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "NUTONE";
export const SITE_TAGLINE = "A New Tone to Your Ideas.";
export const SITE_TITLE = `${SITE_NAME} — Hybrid Digital Agency & Creative Studio`;
export const SITE_DESCRIPTION =
  "NUTONE is a hybrid digital agency and creative studio building websites, Shopify stores, web applications, and digital systems for startups and SMEs.";
export const OG_IMAGE_PATH = "/media/hero-wave-poster.jpg";
export const BRAND_ICON_PNG_PATH = "/brand/nutone-icon-512.png";

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}${BRAND_ICON_PNG_PATH}`,
          width: 512,
          height: 512,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
