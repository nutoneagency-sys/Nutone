import type { Metadata } from "next";
import {
  ADDONS,
  MONTHLY_CARE,
  PROJECT_PRICING,
  type ProjectPricingItem,
} from "./pricing";
import { SERVICES } from "./services";
import { ALL_DETAILED_SERVICES } from "./services-page";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function resolveOptionalHttpUrl(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;

  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function resolveOptionalEmail(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value || !EMAIL_PATTERN.test(value)) return null;
  return value;
}

export function resolveOptionalText(raw: string | undefined): string | null {
  const value = raw?.trim();
  return value ? value : null;
}

function resolveSiteUrl(): string | null {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (typeof window === "undefined" ? process.env.SITE_URL?.trim() : undefined);
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (parsed.username || parsed.password) return null;
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    if (
      process.env.VERCEL_ENV === "production" &&
      parsed.protocol !== "https:"
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export const SITE_URL = resolveSiteUrl();
export const IS_SITE_URL_CONFIGURED = SITE_URL !== null;
export const IS_NON_PROD_DEPLOY =
  process.env.VERCEL_ENV === "preview" ||
  process.env.VERCEL_ENV === "development" ||
  process.env.NEXT_PUBLIC_NOINDEX === "true";

export function absoluteSiteUrl(path: string): string | null {
  if (!SITE_URL) return null;
  if (path === "/" || path === "") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export const SITE_LAST_MODIFIED = "2026-12-25";
export const SITE_NAME = "NUTONE";
export const SITE_ALTERNATE_NAME = "New Tone";
export const SITE_SLOGAN = "THE NEW TONE IN TECHNOLOGY.";
export const SITE_TAGLINE = "A New Tone to Your Ideas.";
export const SITE_TITLE = `${SITE_NAME} | Web Development Agency & Digital Solutions`;
export const SITE_DESCRIPTION =
  "NUTONE is a digital agency and web development studio serving businesses in Egypt and worldwide. We build business websites, Shopify stores, CMS platforms, web applications, and custom digital solutions.";
export const OG_IMAGE_PATH = "/brand/og-image.jpg";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = "image/jpeg";
export const OG_IMAGE_ALT =
  "NUTONE — A New Tone to Your Ideas. Hybrid Digital Agency and Creative Studio.";
export const BRAND_ICON_PNG_PATH = "/brand/nutone-icon-512.png";

export function buildSocialMetadata({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url?: string | null;
}): {
  openGraph: NonNullable<Metadata["openGraph"]>;
  twitter: NonNullable<Metadata["twitter"]>;
} {
  const ogImageUrl = absoluteSiteUrl(OG_IMAGE_PATH);

  return {
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      ...(url ? { url } : {}),
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                width: OG_IMAGE_WIDTH,
                height: OG_IMAGE_HEIGHT,
                type: OG_IMAGE_TYPE,
                alt: OG_IMAGE_ALT,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: ogImageUrl ? "summary_large_image" : "summary",
      title,
      description,
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                alt: OG_IMAGE_ALT,
              },
            ],
          }
        : {}),
    },
  };
}

export function buildPageMetadata({
  path,
  title,
  description,
  isHome = false,
}: {
  path: string;
  title: string;
  description: string;
  isHome?: boolean;
}): Metadata {
  const canonicalUrl = absoluteSiteUrl(path);
  const fullTitle = isHome ? title : `${title} | ${SITE_NAME}`;

  return {
    title: isHome ? { absolute: title } : title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    ...buildSocialMetadata({
      title: fullTitle,
      description,
      url: canonicalUrl,
    }),
  };
}

const baseSocial = buildSocialMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
});

export const BASE_OPEN_GRAPH: NonNullable<Metadata["openGraph"]> =
  baseSocial.openGraph;

export const BASE_TWITTER: NonNullable<Metadata["twitter"]> =
  baseSocial.twitter;

const SERVICE_TYPES_BY_ID: Record<string, string[]> = {
  "web-development": [
    "Web Design & Development",
    "Landing Page Development",
    "Business & Corporate Websites",
  ],
  "web-applications": [
    "Web Application Development",
    "Custom Digital Platforms",
    "MVP Development",
  ],
  "ui-ux-design": ["Shopify E-commerce Development", "CMS Website Development"],
  "backend-api-integration": [
    "Booking & Management Systems",
    "Admin Dashboard Development",
  ],
};

const AREA_SERVED = [
  { "@type": "Country", name: "Egypt" },
  { "@type": "Place", name: "Worldwide" },
] as const;

function buildOrganizationNode(
  siteUrl: string,
  extra?: { hasOfferCatalogId?: string },
) {
  const organizationId = `${siteUrl}/#organization`;
  const contactEmail = resolveOptionalEmail(
    process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  );
  const sameAs = [
    resolveOptionalHttpUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    resolveOptionalHttpUrl(process.env.NEXT_PUBLIC_X_URL),
    resolveOptionalHttpUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
    resolveOptionalHttpUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL),
  ].filter((url): url is string => url !== null);

  return {
    "@type": "Organization",
    "@id": organizationId,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    slogan: SITE_SLOGAN,
    url: siteUrl,
    description: SITE_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}${BRAND_ICON_PNG_PATH}`,
      width: 512,
      height: 512,
    },
    image: {
      "@type": "ImageObject",
      url: `${siteUrl}${OG_IMAGE_PATH}`,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
    },
    areaServed: AREA_SERVED,
    ...(extra?.hasOfferCatalogId
      ? { hasOfferCatalog: { "@id": extra.hasOfferCatalogId } }
      : {}),
    ...(contactEmail ? { email: contactEmail } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

function buildWebSiteNode(siteUrl: string) {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    url: siteUrl,
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

function buildPrimaryImageNode(siteUrl: string) {
  return {
    "@type": "ImageObject",
    url: `${siteUrl}${OG_IMAGE_PATH}`,
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
  };
}

export function buildHomeJsonLd() {
  if (!SITE_URL) return null;

  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const webpageId = `${SITE_URL}/#webpage`;
  const catalogId = `${SITE_URL}/#services`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(SITE_URL, { hasOfferCatalogId: catalogId }),
      buildWebSiteNode(SITE_URL),
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        dateModified: SITE_LAST_MODIFIED,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        primaryImageOfPage: buildPrimaryImageNode(SITE_URL),
        mainEntity: { "@id": catalogId },
      },
      {
        "@type": "OfferCatalog",
        "@id": catalogId,
        name: "NUTONE Digital Services",
        itemListElement: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${SITE_URL}/#service-${service.id}`,
            name: service.title,
            description: service.description,
            serviceType: SERVICE_TYPES_BY_ID[service.id] ?? [service.title],
            provider: { "@id": organizationId },
            areaServed: AREA_SERVED,
            url: `${SITE_URL}/#services`,
          },
        })),
      },
    ],
  };
}

export const PRICING_LAST_MODIFIED = "2026-12-26";
export const PRICING_PAGE_TITLE = "Website & Web App Development Pricing";
export const PRICING_PAGE_DESCRIPTION =
  "Website development pricing from $250+, Shopify stores from $1,300+, web apps from $2,500+, add-ons & Monthly Care for Egypt and global clients. UI/UX included.";

function parseStartingPrice(raw: string): number | null {
  const numeric = Number(raw.replace(/[^0-9.]/g, ""));
  return Number.isFinite(numeric) && numeric > 0 ? numeric : null;
}

/**
 * Emits WebPage + BreadcrumbList + OfferCatalog + Organization + WebSite for /pricing.
 * Intentionally omits FAQPage schema to stay aligned with /faq and Google's
 * restricted FAQPage rich-result eligibility guidelines.
 */
export function buildPricingJsonLd() {
  if (!SITE_URL) return null;

  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const pageUrl = `${SITE_URL}/pricing`;
  const webpageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const catalogId = `${pageUrl}#offers`;

  const projectOffers = PROJECT_PRICING.categories.flatMap((category) =>
    category.items.map((item: ProjectPricingItem) => {
      const minPrice = parseStartingPrice(item.price);
      const description =
        item.description ??
        item.scopeSummary ??
        `${item.title} starting from ${item.price}. Final pricing depends on scope and complexity.`;

      return {
        "@type": "Offer",
        name: item.title,
        category: category.label,
        description,
        url: `${pageUrl}#project-pricing`,
        seller: { "@id": organizationId },
        ...(minPrice !== null
          ? {
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice,
                priceCurrency: "USD",
              },
            }
          : {}),
        itemOffered: {
          "@type": "Service",
          name: item.title,
          description,
          provider: { "@id": organizationId },
          areaServed: AREA_SERVED,
        },
      };
    }),
  );

  const addonOffers = ADDONS.items.map((addon) => {
    const minPrice = addon.isCustom ? null : parseStartingPrice(addon.price);
    return {
      "@type": "Offer",
      name: addon.name,
      category: "Add-ons",
      description: addon.isCustom
        ? `${addon.name} scoped as a custom quote based on project requirements.`
        : `${addon.name} starting from ${addon.price}, priced separately per proposal.`,
      url: `${pageUrl}#add-ons`,
      seller: { "@id": organizationId },
      ...(minPrice !== null
        ? {
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice,
              priceCurrency: "USD",
            },
          }
        : {}),
    };
  });

  const careOffers = MONTHLY_CARE.plans.map((plan) => {
    const monthlyPrice = parseStartingPrice(plan.price);
    return {
      "@type": "Offer",
      name: `Monthly Care — ${plan.name}`,
      category: "Monthly Care",
      seller: { "@id": organizationId },
      ...(monthlyPrice !== null
        ? {
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: monthlyPrice,
              priceCurrency: "USD",
              unitCode: "MON",
              unitText: "MONTH",
            },
          }
        : {}),
      description: `${plan.hoursDisplay} (${plan.hoursLabel}). Ongoing maintenance, minor updates, and technical support within allocated monthly hours.`,
      url: `${pageUrl}#monthly-care`,
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(SITE_URL),
      buildWebSiteNode(SITE_URL),
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: `${PRICING_PAGE_TITLE} | ${SITE_NAME}`,
        description: PRICING_PAGE_DESCRIPTION,
        inLanguage: "en",
        dateModified: PRICING_LAST_MODIFIED,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: buildPrimaryImageNode(SITE_URL),
        mainEntity: { "@id": catalogId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Pricing",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        "@id": catalogId,
        name: "NUTONE Digital Development Pricing, Add-ons & Monthly Care",
        itemListElement: [...projectOffers, ...addonOffers, ...careOffers],
      },
    ],
  };
}

export const FAQ_LAST_MODIFIED = "2026-12-27";
export const FAQ_PAGE_TITLE = "Web Development FAQs & Project Guide";
export const FAQ_PAGE_DESCRIPTION =
  "Answers to common web development FAQs at NUTONE: project process, timelines, pricing basics, revisions, code ownership, hosting, and ongoing support.";

/**
 * Emits eligible WebPage + BreadcrumbList + Organization + WebSite graph for /faq.
 * FAQPage rich results are restricted by Google primarily to well-known
 * government and health sites, so we intentionally omit FAQPage schema here.
 */
export function buildFaqJsonLd() {
  if (!SITE_URL) return null;

  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const pageUrl = `${SITE_URL}/faq`;
  const webpageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(SITE_URL),
      buildWebSiteNode(SITE_URL),
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: `${FAQ_PAGE_TITLE} | ${SITE_NAME}`,
        description: FAQ_PAGE_DESCRIPTION,
        inLanguage: "en",
        dateModified: FAQ_LAST_MODIFIED,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: buildPrimaryImageNode(SITE_URL),
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "FAQ",
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export const SERVICES_LAST_MODIFIED = "2026-12-27";
export const SERVICES_PAGE_TITLE =
  "Web Development Services: Websites, Shopify & Web Apps";
export const SERVICES_PAGE_DESCRIPTION =
  "Explore NUTONE's web development services, from business websites and Shopify stores to custom web applications, MVPs, and business management systems.";

/**
 * Emits WebPage + BreadcrumbList + OfferCatalog (11 Service entities) +
 * Organization + WebSite for /services. Intentionally omits FAQPage schema to
 * stay aligned with /faq and /pricing and Google's restricted FAQPage
 * rich-result eligibility guidelines.
 */
export function buildServicesJsonLd() {
  if (!SITE_URL) return null;

  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const pageUrl = `${SITE_URL}/services`;
  const webpageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const catalogId = `${pageUrl}#catalog`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationNode(SITE_URL, { hasOfferCatalogId: catalogId }),
      buildWebSiteNode(SITE_URL),
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: `${SERVICES_PAGE_TITLE} | ${SITE_NAME}`,
        description: SERVICES_PAGE_DESCRIPTION,
        inLanguage: "en",
        dateModified: SERVICES_LAST_MODIFIED,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: buildPrimaryImageNode(SITE_URL),
        mainEntity: { "@id": catalogId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "OfferCatalog",
        "@id": catalogId,
        name: "NUTONE Digital Development Services",
        itemListElement: ALL_DETAILED_SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${pageUrl}#service-${service.id}`,
            name: service.title,
            description: service.whatItIs,
            serviceType: service.serviceType,
            provider: { "@id": organizationId },
            areaServed: AREA_SERVED,
            url: `${pageUrl}#${service.id}`,
          },
        })),
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
