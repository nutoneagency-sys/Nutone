import { SERVICES } from "./services";
import {
  resolveOptionalEmail,
  resolveOptionalHttpUrl,
  resolveOptionalText,
} from "./site";

export type FooterSocialId = "linkedin" | "x" | "github" | "youtube" | "email";

export interface FooterInfoItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  alertMessage: string;
  suggestProjectAction?: boolean;
}

export interface FooterSocialItem {
  id: FooterSocialId;
  label: string;
  href: string | null;
  info: FooterInfoItem;
}

export type FooterLinkItem =
  | {
      kind: "link";
      id: string;
      label: string;
      href: string;
      scrollTarget?: "top" | string;
    }
  | {
      kind: "action";
      id: string;
      label: string;
      action: "project";
    }
  | {
      kind: "info";
      id: string;
      label: string;
      info: FooterInfoItem;
    };

export interface FooterColumn {
  id: string;
  heading: string;
  items: FooterLinkItem[];
}

export interface FooterLegalItem {
  id: string;
  label: string;
  info: FooterInfoItem;
}

export const FOOTER_COPYRIGHT_YEAR = 2026;
export const FOOTER_TAGLINE = "THE NEW TONE IN TECHNOLOGY.";
export const FOOTER_DESCRIPTION_LINES = [
  "Hybrid digital agency & creative studio.",
  "A new tone to your ideas.",
] as const;

export const FOOTER_CONTACT = {
  email: resolveOptionalEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  emailPlaceholder: "Email coming soon",
  location: resolveOptionalText(process.env.NEXT_PUBLIC_STUDIO_LOCATION),
  locationPlaceholder: "Egypt & International",
} as const;

const SERVICE_FOOTER_ANCHORS: Record<string, string> = {
  "web-development": "/services#group-websites",
  "web-applications": "/services#group-web-apps",
  "ui-ux-design": "/services#group-ecommerce",
  "backend-api-integration": "/services#group-business-systems",
};

export const FAQ_INFO: FooterInfoItem = {
  id: "faqs",
  badge: "Key Policies",
  title: "Frequently Asked Questions",
  description:
    "Quick answers from NUTONE's confirmed policies. Full FAQ page is planned.",
  alertMessage:
    "Who we serve: startups, entrepreneurs & SMEs in Egypt and worldwide. Comms: WhatsApp Business, replies within 24h on business days (no instant promise after hours), decisions in writing. Payment: 50% upfront / 50% before final handover (milestone-based for projects over 1 month, agreed in the proposal); 7 calendar days after written late-payment notice. Revisions: 1–4 rounds per package within scope (staging included on platform levels); changes require written approval & quote. Ownership: clients own delivered code; we may showcase launched work unless agreed otherwise. Warranty: 30-day bug warranty within scope.",
  suggestProjectAction: true,
};

function buildSocialInfo(label: string): FooterInfoItem {
  return {
    id: `social-${label.toLowerCase()}`,
    badge: "Pending Setup",
    title: `${label} Channel`,
    description: `The official NUTONE ${label} link has not been connected yet.`,
    alertMessage:
      "Placeholder channel only — configure the corresponding NEXT_PUBLIC_ environment variable once the official handle is confirmed.",
  };
}

export const FOOTER_SOCIAL_ITEMS: FooterSocialItem[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: resolveOptionalHttpUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    info: buildSocialInfo("LinkedIn"),
  },
  {
    id: "x",
    label: "X",
    href: resolveOptionalHttpUrl(process.env.NEXT_PUBLIC_X_URL),
    info: buildSocialInfo("X"),
  },
  {
    id: "github",
    label: "GitHub",
    href: resolveOptionalHttpUrl(process.env.NEXT_PUBLIC_GITHUB_URL),
    info: buildSocialInfo("GitHub"),
  },
  {
    id: "youtube",
    label: "YouTube",
    href: resolveOptionalHttpUrl(process.env.NEXT_PUBLIC_YOUTUBE_URL),
    info: buildSocialInfo("YouTube"),
  },
  {
    id: "email",
    label: "Email",
    href: FOOTER_CONTACT.email ? `mailto:${FOOTER_CONTACT.email}` : null,
    info: {
      id: "social-email",
      badge: "Pending Setup",
      title: "Studio Email",
      description: "The official NUTONE email address has not been connected yet.",
      alertMessage:
        "WhatsApp Business is our official client channel once launched. Set NEXT_PUBLIC_CONTACT_EMAIL after the official domain and inbox are confirmed.",
      suggestProjectAction: true,
    },
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    id: "company",
    heading: "Company",
    items: [
      {
        kind: "link",
        id: "home",
        label: "Home",
        href: "/",
        scrollTarget: "top",
      },
      {
        kind: "link",
        id: "about-us",
        label: "About Us",
        href: "/#about",
        scrollTarget: "about",
      },
      {
        kind: "link",
        id: "our-services",
        label: "Services",
        href: "/services",
      },
      {
        kind: "link",
        id: "our-work",
        label: "Work",
        href: "/#work-showcase",
        scrollTarget: "work-showcase",
      },
      {
        kind: "link",
        id: "pricing",
        label: "Pricing",
        href: "/pricing",
      },
    ],
  },
  {
    id: "services",
    heading: "Services",
    items: SERVICES.map((service) => ({
      kind: "link",
      id: service.id,
      label: service.title,
      href: SERVICE_FOOTER_ANCHORS[service.id] ?? "/services",
    })),
  },
  {
    id: "resources",
    heading: "Resources",
    items: [
      {
        kind: "link",
        id: "approach",
        label: "Our Process",
        href: "/#process",
        scrollTarget: "process",
      },
      {
        kind: "link",
        id: "faqs",
        label: "FAQs",
        href: "/faq",
      },
      {
        kind: "action",
        id: "start-project",
        label: "Start New Project",
        action: "project",
      },
      {
        kind: "link",
        id: "contact-us",
        label: "Contact Us",
        href: "/#final-cta",
        scrollTarget: "final-cta",
      },
    ],
  },
];

export const FOOTER_LEGAL_ITEMS: FooterLegalItem[] = [
  {
    id: "privacy-policy",
    label: "Privacy Policy",
    info: {
      id: "privacy-policy",
      badge: "Draft Pending",
      title: "Privacy Policy",
      description:
        "The finalized privacy policy will be published ahead of official launch.",
      alertMessage:
        "This preview site does not submit or store personal project brief data yet.",
    },
  },
  {
    id: "terms-of-service",
    label: "Terms of Service",
    info: {
      id: "terms-of-service",
      badge: "Draft Pending",
      title: "Terms of Service",
      description:
        "Formal contract text is pending final review ahead of launch.",
      alertMessage:
        "Confirmed terms: written agreement & payment schedule before work (50% upfront / 50% before final handover, or agreed milestones for projects over 1 month), 7 calendar days after written late-payment notice, 1–4 revision rounds per package (plus staging on platform levels), client code ownership, portfolio rights post-launch unless agreed otherwise, and a 30-day bug warranty.",
    },
  },
  {
    id: "cookies-settings",
    label: "Cookies Settings",
    info: {
      id: "cookies-settings",
      badge: "Consent Controls",
      title: "Cookies Settings",
      description:
        "Manage optional Google Analytics 4 page-view measurement preferences.",
      alertMessage:
        "Analytics remains disabled until you choose to allow it. Advertising storage, personalization, and form contents are never sent.",
    },
  },
];
