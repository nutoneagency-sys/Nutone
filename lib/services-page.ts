import {
  PROJECTS,
  type ProjectDisciplineId,
  type ProjectItem,
} from "./projects";

export type ServiceGroupId =
  | "websites"
  | "ecommerce"
  | "web-apps"
  | "business-systems";

export type CapabilityIconName =
  | "design"
  | "frontend"
  | "backend"
  | "database"
  | "auth"
  | "integrations"
  | "responsive"
  | "testing";

export interface ServiceOverviewCategory {
  id: ServiceGroupId;
  letter: string;
  index: string;
  anchorId: string;
  title: string;
  scopeTags: string[];
  description: string;
  accentNote: string;
}

export interface DetailedServiceItem {
  id: string;
  index: string;
  title: string;
  serviceType: string;
  whatItIs: string;
  whatItSolves: string;
  keyCapabilities: string[];
  whoItsFor: string;
  relatedDisciplines: ProjectDisciplineId[];
  ctaLabel: string;
}

export interface ServiceGroupData {
  id: ServiceGroupId;
  letter: string;
  anchorId: string;
  label: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  services: DetailedServiceItem[];
}

export interface ExecutionCapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: CapabilityIconName;
}

export interface ServicesApproachStage {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface ServicesWhyPrinciple {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface ServicesFaqItem {
  id: string;
  question: string;
  answer: string;
  relatedLink?: {
    label: string;
    href: string;
  };
}

export interface PricingDirectionPoint {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const SERVICES_HERO = {
  eyebrow: "Services",
  concept: "A New Frequency. A New Perspective.",
  titleLineOne: "Digital Solutions,",
  titleLineTwoPrefix: "Built Around",
  titleLineTwoAccent: "Your Vision.",
  description:
    "NUTONE is a creative technology studio that designs and develops custom websites, Shopify stores, web applications, and business systems — uniting visual craft, thoughtful UX, and purposeful engineering around your goals.",
  primaryCta: "Start a Project",
  secondaryCta: "Explore Our Work",
  secondaryHref: "/#work-showcase",
  heroImageSrc: "/media/services-hero-visual.jpg",
  heroImageAlt:
    "Layered frosted glass architectural planes intersected by flowing Signal Blue frequency ribbons on a soft off-white canvas",
} as const;

export const SERVICE_OVERVIEW_CATEGORIES: ServiceOverviewCategory[] = [
  {
    id: "websites",
    letter: "A",
    index: "01",
    anchorId: "group-websites",
    title: "Websites & Digital Presence",
    scopeTags: [
      "Landing Pages",
      "Portfolio Websites",
      "Business Websites",
    ],
    description:
      "Professional websites designed to build credibility, communicate your value clearly, and turn visitors into enquiries.",
    accentNote: "04 website solutions",
  },
  {
    id: "ecommerce",
    letter: "B",
    index: "02",
    anchorId: "group-ecommerce",
    title: "E-commerce",
    scopeTags: ["Shopify Stores"],
    description:
      "Structured Shopify storefronts built for smooth browsing, clear product presentation, and dependable checkout flows.",
    accentNote: "01 commerce solution",
  },
  {
    id: "web-apps",
    letter: "C",
    index: "03",
    anchorId: "group-web-apps",
    title: "Web Applications",
    scopeTags: ["Web Apps", "Platforms", "MVPs"],
    description:
      "Custom web applications and digital platforms shaped around specific product ideas, user flows, and business logic.",
    accentNote: "03 product levels",
  },
  {
    id: "business-systems",
    letter: "D",
    index: "04",
    anchorId: "group-business-systems",
    title: "Business Systems",
    scopeTags: [
      "Booking Systems",
      "Admin Dashboards",
      "Management Systems",
    ],
    description:
      "Centralized digital systems that organize appointments, internal records, and everyday operations in one clear workspace.",
    accentNote: "03 operational systems",
  },
];

export const SERVICE_GROUPS: ServiceGroupData[] = [
  {
    id: "websites",
    letter: "A",
    anchorId: "group-websites",
    label: "Group A — Websites & Digital Presence",
    title: "Websites & Digital Presence",
    description:
      "From focused launch pages to editable corporate websites, each build combines custom UI/UX with responsive structure and clean on-page foundations.",
    imageSrc: "/media/services-websites-visual.jpg",
    imageAlt:
      "Layered frosted glass viewport sheets traversed by a slender Signal Blue ribbon wave representing websites and digital presence",
    services: [
      {
        id: "landing-pages",
        index: "01",
        title: "Landing Pages",
        serviceType: "Landing Page Development",
        whatItIs:
          "A single-page, goal-oriented website structured to present one offer, product, campaign, or core service with clarity and visual focus.",
        whatItSolves:
          "Replaces scattered links or cluttered pages with one decisive narrative that explains your value quickly and guides visitors toward a single action.",
        keyCapabilities: [
          "Focused section flow tailored to your offer",
          "Custom UI/UX layout and responsive build",
          "Contact or enquiry form with clear routing",
          "Basic on-page structure (titles, meta, sitemap)",
          "Foundational analytics setup",
        ],
        whoItsFor:
          "Entrepreneurs, startups, and businesses launching a new offer, testing demand, or directing social traffic to one conversion page.",
        relatedDisciplines: ["web-development"],
        ctaLabel: "Discuss Your Project",
      },
      {
        id: "portfolio-websites",
        index: "02",
        title: "Portfolio Websites",
        serviceType: "Portfolio Website Development",
        whatItIs:
          "A curated personal or studio website designed to present your work, craft, story, and contact path in an intentional editorial frame.",
        whatItSolves:
          "Gives prospective clients and collaborators a credible home outside social feeds where projects can be evaluated clearly and memorably.",
        keyCapabilities: [
          "Editorial showcase layouts for projects and case details",
          "Custom visual direction aligned with your identity",
          "Responsive presentation across desktop and mobile",
          "Direct enquiry form and contact links",
          "Basic on-page titles, metadata, and sitemap",
        ],
        whoItsFor:
          "Designers, consultants, photographers, founders, and creative businesses seeking a polished digital showcase.",
        relatedDisciplines: ["web-development", "ui-ux-design"],
        ctaLabel: "Discuss Your Project",
      },
      {
        id: "business-corporate-websites",
        index: "03",
        title: "Business & Corporate Websites",
        serviceType: "Business & Corporate Website Development",
        whatItIs:
          "A multi-page website built to represent your company's identity, services, positioning, and key contact journeys cohesively.",
        whatItSolves:
          "Elevates credibility for growing companies whose services need more structure than a single page can communicate effectively.",
        keyCapabilities: [
          "Multi-page site architecture with clear navigation",
          "Custom UI/UX designed around your brand tone",
          "Dedicated service, overview, and contact pages",
          "On-page SEO basics across core pages",
          "Analytics and enquiry form event tracking",
        ],
        whoItsFor:
          "SMEs, agencies, service providers, and established organizations refreshing or building their primary online presence.",
        relatedDisciplines: ["web-development"],
        ctaLabel: "Discuss Your Project",
      },
      {
        id: "website-cms-dashboard",
        index: "04",
        title: "Website + CMS Dashboard",
        serviceType: "CMS Website Development",
        whatItIs:
          "A custom business website paired with a content management dashboard so your team can update copy, media, and articles directly.",
        whatItSolves:
          "Removes the bottleneck of waiting for code edits every time you publish an update, news item, case study, or image change.",
        keyCapabilities: [
          "All core business website capabilities per scope",
          "Custom CMS dashboard with organized collections",
          "Content and media library management",
          "Optional blog or news publishing workflow",
          "User authentication and admin access controls",
        ],
        whoItsFor:
          "Marketing teams, active businesses, and content-driven brands that regularly update pages, announcements, or articles.",
        relatedDisciplines: ["web-development", "backend-api-integration"],
        ctaLabel: "Discuss Your Project",
      },
    ],
  },
  {
    id: "ecommerce",
    letter: "B",
    anchorId: "group-ecommerce",
    label: "Group B — E-commerce Solutions",
    title: "E-commerce Solutions",
    description:
      "Custom Shopify storefronts designed around clear merchandising, effortless navigation, and dependable purchasing journeys.",
    imageSrc: "/media/services-ecommerce-visual.jpg",
    imageAlt:
      "Minimal translucent frosted glass pedestals and display planes threaded by a Signal Blue glass ribbon representing Shopify e-commerce",
    services: [
      {
        id: "shopify-ecommerce",
        index: "05",
        title: "Shopify E-commerce",
        serviceType: "Shopify E-commerce Development",
        whatItIs:
          "A custom-designed Shopify online store tailored around your brand identity, product catalog, collections, and end-to-end checkout flow.",
        whatItSolves:
          "Replaces generic, hard-to-navigate store templates with a structured shopping experience that makes browsing, selecting, and buying straightforward on every screen.",
        keyCapabilities: [
          "Custom Shopify storefront design and theme structure",
          "Product and collection page templates",
          "Store navigation, filtering structure, and cart setup",
          "Payment gateway integration and checkout configuration",
          "Shipping zones and rate setup within scope",
        ],
        whoItsFor:
          "Product-based brands, retail businesses, and entrepreneurs launching or elevating a dedicated online store on Shopify.",
        relatedDisciplines: ["web-development", "ui-ux-design"],
        ctaLabel: "Discuss Your Project",
      },
    ],
  },
  {
    id: "web-apps",
    letter: "C",
    anchorId: "group-web-apps",
    label: "Group C — Web Applications & Platforms",
    title: "Web Applications & Platforms",
    description:
      "Scoped by system complexity and required functionality — not by page count — with structured staging reviews and a 30-day bug warranty after delivery.",
    imageSrc: "/media/services-webapps-visual.jpg",
    imageAlt:
      "Isometric stacked frosted glass layers connected by slender silver pins and Signal Blue glass ribbons representing web applications and platforms",
    services: [
      {
        id: "custom-web-applications",
        index: "06",
        title: "Custom Web Applications",
        serviceType: "Custom Web Application Development",
        whatItIs:
          "Browser-based software designed and engineered around your exact business rules, user roles, interfaces, and operational requirements.",
        whatItSolves:
          "Eliminates workarounds when off-the-shelf tools or spreadsheets no longer match how your business serves customers or manages data.",
        keyCapabilities: [
          "Tailored user journeys and interactive application UI",
          "Custom backend logic and database architecture",
          "User accounts, authentication, and protected workflows",
          "API connections and agreed third-party integrations",
          "Staging review rounds prior to launch",
        ],
        whoItsFor:
          "Businesses and product owners needing purpose-built software tailored to unique workflows or customer-facing experiences.",
        relatedDisciplines: ["web-applications", "backend-api-integration"],
        ctaLabel: "Discuss Your Project",
      },
      {
        id: "mvp-development",
        index: "07",
        title: "MVP Development",
        serviceType: "MVP Development",
        whatItIs:
          "A focused first release of your digital product built around the essential features needed to launch, learn from real users, and validate the concept.",
        whatItSolves:
          "Helps founders move from an idea to a working product without overbuilding secondary features before confirming market fit.",
        keyCapabilities: [
          "Essential feature definition prioritized around validation",
          "Core user accounts and interactive user dashboard",
          "Clean foundational database and business logic",
          "Basic admin interface for early operations",
          "Structured architecture ready for future expansion",
        ],
        whoItsFor:
          "Startup founders, entrepreneurs, and venture teams bringing a new web product idea to its first live audience.",
        relatedDisciplines: ["web-applications"],
        ctaLabel: "Discuss Your Project",
      },
      {
        id: "digital-platforms",
        index: "08",
        title: "Digital Platforms",
        serviceType: "Digital Platform Development",
        whatItIs:
          "Interconnected multi-role platforms uniting customer portals, internal administration, complex business logic, and coordinated workflows.",
        whatItSolves:
          "Brings multiple user groups, permissions, datasets, and operational steps into one dependable environment instead of disconnected tools.",
        keyCapabilities: [
          "Role-based accounts and granular permission controls",
          "Dedicated portals for distinct user groups",
          "Multi-step workflows and data processing rules",
          "Advanced data management and custom APIs",
          "Staging review cycles and performance checks",
        ],
        whoItsFor:
          "Scaling companies, service marketplaces, and organizations managing complex multi-user digital ecosystems.",
        relatedDisciplines: ["web-applications", "backend-api-integration"],
        ctaLabel: "Discuss Your Project",
      },
    ],
  },
  {
    id: "business-systems",
    letter: "D",
    anchorId: "group-business-systems",
    label: "Group D — Business Systems",
    title: "Business Systems",
    description:
      "Operational software scoped within our platform tiers according to complexity — uniting scheduling, structured data, and administrative oversight.",
    imageSrc: "/media/services-systems-visual.jpg",
    imageAlt:
      "Precision translucent glass matrix with silver guide rails and Signal Blue glass ribbon accents representing booking and management systems",
    services: [
      {
        id: "booking-systems",
        index: "09",
        title: "Booking Systems",
        serviceType: "Booking System Development",
        whatItIs:
          "Custom scheduling and reservation systems built to handle availability, appointment requests, time slots, and customer booking flows.",
        whatItSolves:
          "Reduces manual back-and-forth messaging, double bookings, and scattered calendars by turning reservations into a guided self-service flow.",
        keyCapabilities: [
          "Availability and time-slot management logic",
          "Customer booking flow tailored to your services",
          "Administrative controls to view and update reservations",
          "Clear confirmation states and structured records",
          "Optional integration with agreed external tools",
        ],
        whoItsFor:
          "Service businesses, clinics, studios, consultants, and venues managing appointments or resource reservations.",
        relatedDisciplines: ["web-applications", "backend-api-integration"],
        ctaLabel: "Discuss Your Project",
      },
      {
        id: "management-systems",
        index: "10",
        title: "Management Systems",
        serviceType: "Custom Business Management Systems",
        whatItIs:
          "Centralized internal systems designed to organize records, tasks, client information, and day-to-day operational processes in one place.",
        whatItSolves:
          "Replaces fragmented spreadsheets and disconnected handoffs with a single source of truth shaped around how your team actually operates.",
        keyCapabilities: [
          "Structured records and relational data architecture",
          "Custom operational workflows and status tracking",
          "Role-appropriate team access and permissions",
          "Search, filtering, and organized information views",
          "Custom integrations scoped to your existing stack",
        ],
        whoItsFor:
          "Growing teams and operational businesses ready to streamline internal processes and centralize critical data.",
        relatedDisciplines: ["web-applications", "backend-api-integration"],
        ctaLabel: "Discuss Your Project",
      },
      {
        id: "admin-dashboards",
        index: "11",
        title: "Admin Dashboards",
        serviceType: "Admin Dashboard Development",
        whatItIs:
          "Purpose-built administrative interfaces that give operators clear visibility and structured control over users, content, records, and system settings.",
        whatItSolves:
          "Eliminates blind spots and error-prone manual edits by surfacing essential actions and operational views inside one intuitive control panel.",
        keyCapabilities: [
          "Clear data tables, filters, and record detail views",
          "User, role, and permission management controls",
          "Content, order, or request oversight workflows",
          "Authenticated admin access and action clarity",
          "Responsive layouts for monitoring on desktop or tablet",
        ],
        whoItsFor:
          "Product operators, platform teams, and business owners managing live applications, portals, or customer-facing systems.",
        relatedDisciplines: ["web-applications", "backend-api-integration"],
        ctaLabel: "Discuss Your Project",
      },
    ],
  },
];

export const ALL_DETAILED_SERVICES: DetailedServiceItem[] = SERVICE_GROUPS.flatMap(
  (group) => group.services,
);

export const EXECUTION_CAPABILITIES: ExecutionCapabilityItem[] = [
  {
    id: "ui-ux-design",
    index: "01",
    title: "UI/UX & Custom Design",
    description:
      "User journeys, visual hierarchy, interface systems, and interactive polish — included directly inside project delivery rather than billed separately.",
    icon: "design",
  },
  {
    id: "frontend-development",
    index: "02",
    title: "Frontend Development",
    description:
      "Semantic, accessible, fast-loading interfaces engineered with clean component architecture and purposeful motion.",
    icon: "frontend",
  },
  {
    id: "backend-development",
    index: "03",
    title: "Backend Development",
    description:
      "Server-side business logic, secure endpoints, and data validation structured to keep applications reliable and maintainable.",
    icon: "backend",
  },
  {
    id: "database-architecture",
    index: "04",
    title: "Database & Architecture",
    description:
      "Well-modeled data structures and application architecture tailored to current requirements and clean future expansion.",
    icon: "database",
  },
  {
    id: "auth-permissions",
    index: "05",
    title: "Authentication & Permissions",
    description:
      "Protected user accounts, admin sign-in flows, and role-based access controls matched to each platform's security boundary.",
    icon: "auth",
  },
  {
    id: "api-integrations",
    index: "06",
    title: "API & Third-party Integrations",
    description:
      "Connecting external services, payment gateways, analytics, or business tools whenever required and confirmed within scope.",
    icon: "integrations",
  },
  {
    id: "responsive-development",
    index: "07",
    title: "Responsive Development",
    description:
      "Intentional layouts adapted across desktop, tablet, and mobile screens rather than compressed versions of desktop views.",
    icon: "responsive",
  },
  {
    id: "testing-deployment",
    index: "08",
    title: "Testing & Deployment",
    description:
      "Cross-device QA checks, structured revision reviews, staging verification for platforms, and clean production handover.",
    icon: "testing",
  },
];

export const SERVICES_APPROACH_STAGES: ServicesApproachStage[] = [
  {
    id: "understand-vision",
    index: "01",
    title: "Understand the Vision",
    description:
      "We learn about your business, audience, goals, and existing materials before recommending a direction.",
  },
  {
    id: "define-solution",
    index: "02",
    title: "Define the Right Solution",
    description:
      "We turn objectives into clear requirements, scope, deliverables, timeline, and written agreement.",
  },
  {
    id: "design-experience",
    index: "03",
    title: "Design the Experience",
    description:
      "We shape the structure, user flows, and visual interface with custom UI/UX built into the project.",
  },
  {
    id: "build-product",
    index: "04",
    title: "Build the Product",
    description:
      "We develop the frontend, backend logic, integrations, and systems defined in the approved scope.",
  },
  {
    id: "test-refine",
    index: "05",
    title: "Test & Refine",
    description:
      "We review functionality across devices and complete structured revision rounds for written sign-off.",
  },
  {
    id: "launch-deliver",
    index: "06",
    title: "Launch & Deliver",
    description:
      "We hand over delivered code, files, and access cleanly, with optional ongoing Monthly Care available.",
  },
];

export const SERVICES_WHY_PRINCIPLES: ServicesWhyPrinciple[] = [
  {
    id: "purposeful-innovation",
    index: "01",
    title: "Purposeful Innovation",
    description:
      "We choose technologies and ideas that solve concrete problems — never adding complexity just to follow a trend.",
  },
  {
    id: "custom-built-solutions",
    index: "02",
    title: "Custom-Built Solutions",
    description:
      "Every layout, workflow, and system is shaped around how your business operates rather than forced into a rigid template.",
  },
  {
    id: "design-meets-technology",
    index: "03",
    title: "Design Meets Technology",
    description:
      "Visual craft and engineering sit inside one unified process, so products look refined and function cleanly from day one.",
  },
  {
    id: "quality-without-compromise",
    index: "04",
    title: "Quality Without Compromise",
    description:
      "Clean code, thoughtful typography, responsive precision, and disciplined QA guide every stage before handover.",
  },
  {
    id: "transparent-collaboration",
    index: "05",
    title: "Transparent Collaboration",
    description:
      "Scope, revisions, timelines, and decisions are documented in writing with clear check-ins and honest expectations.",
  },
  {
    id: "real-business-needs",
    index: "06",
    title: "Built Around Real Business Needs",
    description:
      "Every screen and feature exists to clarify your offer, reduce manual friction, or support the outcomes that matter to your users.",
  },
];

export const PRICING_DIRECTION = {
  eyebrow: "Pricing Philosophy",
  titlePrefix: "The Right Solution.",
  titleAccent: "A Clear Starting Point.",
  description:
    "Every engagement is scoped around the real complexity, functionality, and goals of your project — not guesswork or vague retainers.",
  points: [
    {
      id: "starting-prices",
      index: "01",
      title: "Clear starting prices",
      description:
        "Transparent baseline tiers help you gauge investment early, while final quotes reflect your confirmed scope.",
    },
    {
      id: "custom-scope",
      index: "02",
      title: "Custom project scope",
      description:
        "Deliverables, revisions, integrations, and timelines are documented and agreed in writing before work begins.",
    },
    {
      id: "milestone-payments",
      index: "03",
      title: "Milestone-based for longer builds",
      description:
        "Projects extending beyond one month follow agreed milestone-based payment stages defined inside the proposal.",
    },
  ] satisfies PricingDirectionPoint[],
  ctaLabel: "Explore Pricing",
  ctaHref: "/pricing",
} as const;

export const SERVICES_FAQ_ITEMS: ServicesFaqItem[] = [
  {
    id: "project-types",
    question: "What type of projects does NUTONE work on?",
    answer:
      "NUTONE designs and builds landing pages, portfolio websites, business and corporate websites, CMS-backed websites, Shopify e-commerce stores, custom web applications, MVPs, digital platforms, booking systems, management systems, and admin dashboards. Custom UI/UX design is included directly inside project delivery.",
  },
  {
    id: "fully-custom",
    question: "Can you build a fully custom solution?",
    answer:
      "Yes. Whether you need a tailored business website, a product MVP, or an internal management system built around specific workflows, we scope each solution around your requirements, user roles, and operational needs before writing code.",
  },
  {
    id: "design-and-development",
    question: "Do you provide both design and development?",
    answer:
      "Yes. Design and engineering happen inside one unified studio workflow. Custom UI/UX design is included as part of delivering a complete digital solution — not billed as a separate disconnected service.",
  },
  {
    id: "third-party-integrations",
    question: "Can you integrate third-party services?",
    answer:
      "Yes, when an integration is technically suitable for your project and agreed inside the written scope. Common examples include payment gateways for Shopify stores, analytics setup, external APIs, or business tools confirmed during discovery and proposal.",
  },
  {
    id: "existing-project",
    question: "Can you work with an existing website or application?",
    answer:
      "We can review an existing website or application during discovery to advise whether targeted improvements, an expansion, a migration, or a rebuild makes the most practical sense. Scope and feasibility are confirmed in writing after evaluating the current setup.",
  },
  {
    id: "startups-and-established",
    question: "Do you work with startups and established businesses?",
    answer:
      "Yes. NUTONE partners with entrepreneurs, early-stage founders validating an MVP, growing small businesses, and established organizations refreshing their digital presence or modernizing internal systems — both in Egypt and internationally.",
  },
];

export const SERVICES_FINAL_CTA = {
  eyebrow: "Next Step",
  titlePrefix: "Have an Idea",
  titleAccent: "Worth Building?",
  description: "Let's explore the right digital solution for your business.",
  primaryCta: "Start a Project",
  secondaryCta: "Contact Us",
  secondaryHref: "/#final-cta",
} as const;

export const SERVICES_WORK_SECTION = {
  eyebrow: "Selected Work",
  titlePrefix: "Ideas Turned Into",
  titleAccent: "Reality.",
  description:
    "Explore how our services translate into real digital outcomes. Our portfolio highlights verified client projects as they launch.",
  emptyEyebrow: "Open Portfolio Slots",
  emptyTitle: "The Next One Is Yours.",
  emptyDescription:
    "We never publish fictional client work or fabricated case studies. NUTONE's portfolio is open for new collaborations across websites, Shopify stores, web applications, and custom business systems.",
  emptyImageSrc: "/projects/next-project.webp",
  emptyImageAlt:
    "Translucent blue frequency wave framing a frosted glass plus tile representing an open project slot",
  ctaLabel: "Explore All Projects",
  ctaHref: "/#work-showcase",
} as const;

/**
 * Returns ONLY real published projects (excluding open-slot placeholders).
 * Automatically populates Selected Work and Detailed Services once real entries
 * are added to lib/projects.ts.
 */
export function getRealPublishedProjects(): ProjectItem[] {
  return PROJECTS.filter((project) => project.kind !== "Open Slot");
}

export function getRelatedProjectsForService(
  disciplines: ProjectDisciplineId[],
): ProjectItem[] {
  const realProjects = getRealPublishedProjects();
  if (realProjects.length === 0) return [];
  return realProjects.filter((project) =>
    disciplines.includes(project.category),
  );
}
