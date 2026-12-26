export type PricingWaveVariant = "one" | "two" | "three" | "four";

export interface PricingHeroWaveNode {
  id: string;
  label: string;
  price: string;
  /** Position along the curve normalized 0..1 */
  t: number;
  /** Approximate desktop label alignment */
  align: "left" | "center" | "right";
}

export interface PricingBulletItem {
  text: string;
  excluded?: boolean;
}

export interface ProjectPricingItem {
  id: string;
  index: string;
  title: string;
  price: string;
  priceLabel?: string;
  description?: string;
  scopeSummary?: string;
  highlightsHeading?: string;
  highlights?: PricingBulletItem[];
  timeline?: string;
  waveVariant: PricingWaveVariant;
  /** Optional smooth-scroll reference to an on-page scope note */
  noteHref?: string;
  noteLabel?: string;
  ctaLabel: string;
}

export interface ProjectPricingCategory {
  id: string;
  label: string;
  shortLabel: string;
  subtitle?: string;
  items: ProjectPricingItem[];
  footnote?: string;
}

export type IncludedIconName =
  | "palette"
  | "devices"
  | "layers"
  | "shield"
  | "revisions"
  | "handover";

export interface IncludedItem {
  id: string;
  index: string;
  label: string;
  icon: IncludedIconName;
}

export interface AddonItem {
  id: string;
  name: string;
  price: string;
  isCustom?: boolean;
}

export interface MonthlyCarePlan {
  id: string;
  index: string;
  name: string;
  price: string;
  cadence: string;
  hours: number;
  hoursDisplay: string;
  hoursLabel: string;
  maxHours: number;
  highlights?: string[];
  featured?: boolean;
}

export interface PaymentMilestone {
  id: string;
  percentage: string;
  title: string;
  description: string;
}

export interface PricingPrinciple {
  id: string;
  index: string;
  statement: string;
}

export interface PricingFaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface QuickJumpLink {
  id: string;
  label: string;
  target: string;
}

export const PRICING_QUICK_JUMPS: QuickJumpLink[] = [
  { id: "jump-projects", label: "Project Pricing", target: "project-pricing" },
  { id: "jump-included", label: "What's Included", target: "whats-included" },
  { id: "jump-addons", label: "Add-ons", target: "add-ons" },
  { id: "jump-care", label: "Monthly Care", target: "monthly-care" },
  { id: "jump-payment", label: "Payment", target: "payment-structure" },
  { id: "jump-faq", label: "FAQ", target: "pricing-faq" },
];

export const PRICING_HERO = {
  eyebrow: "Pricing",
  titleLineOne: "Transparent Pricing.",
  titleLineTwoPrefix: "Meaningful",
  titleLineTwoAccent: "Value.",
  subtitle:
    "Clear website development pricing and starting points for Shopify stores, web apps, and custom digital solutions — scoped around your goals and business value.",
  supportingNote: "All prices are starting from, not fixed quotes.",
  primaryCta: "Explore Starting Points",
  secondaryCta: "Start Your Project",
  visualCaption: "Indicative starting points by scope & complexity",
  waveNodes: [
    {
      id: "node-landing",
      label: "Landing Page",
      price: "$250+",
      t: 0.08,
      align: "left",
    },
    {
      id: "node-business",
      label: "Business Site",
      price: "$600+",
      t: 0.28,
      align: "center",
    },
    {
      id: "node-cms",
      label: "Website + CMS",
      price: "$1,200+",
      t: 0.49,
      align: "center",
    },
    {
      id: "node-mvp",
      label: "Web App / MVP",
      price: "$2,500+",
      t: 0.71,
      align: "center",
    },
    {
      id: "node-enterprise",
      label: "Enterprise / Portal",
      price: "$7,000+",
      t: 0.92,
      align: "right",
    },
  ] satisfies PricingHeroWaveNode[],
} as const;

export const PROJECT_PRICING = {
  eyebrow: "Project Pricing",
  titlePrefix: "Choose Your",
  titleAccent: "Starting Point.",
  subtitle:
    "Explore our website development packages, e-commerce stores, and custom web application levels — priced by project scope and complexity.",
  categories: [
    {
      id: "website-ecommerce",
      label: "WEBSITE & E-COMMERCE",
      shortLabel: "04 Starting Tiers",
      items: [
        {
          id: "landing-pages",
          index: "01",
          title: "Landing Pages",
          price: "$250+",
          priceLabel: "Starting from",
          description: "Focused landing or portfolio page.",
          highlightsHeading: "Key scope",
          highlights: [
            { text: "1 page — up to 7 sections" },
            { text: "Portfolio websites in the same tier" },
            { text: "Contact / Enquiry form" },
            { text: "Basic SEO (title/meta, sitemap)" },
            { text: "Basic analytics" },
            { text: "1 revision round" },
          ],
          timeline: "Timeline: 3–5 days (if materials are ready)",
          waveVariant: "one",
          ctaLabel: "Request Quote",
        },
        {
          id: "business-websites",
          index: "02",
          title: "Business / Corporate Websites",
          price: "$600+",
          priceLabel: "Starting from",
          description: "Professional corporate web presence.",
          highlightsHeading: "Key scope",
          highlights: [
            { text: "Up to 4 pages" },
            { text: "Contact forms" },
            { text: "On-page SEO for all pages (basics)" },
            { text: "Analytics + form event tracking" },
            { text: "2 revision rounds" },
          ],
          timeline: "Timeline: 7–14 days",
          waveVariant: "two",
          ctaLabel: "Request Quote",
        },
        {
          id: "website-cms",
          index: "03",
          title: "Website + CMS Dashboard",
          price: "$1,200+",
          priceLabel: "Starting from",
          description: "Editable site with content dashboard.",
          highlightsHeading: "Key scope",
          highlights: [
            { text: "Up to 8 pages" },
            { text: "All business site features per scope" },
            { text: "CMS dashboard" },
            { text: "Content & media management" },
            { text: "Blog / News when needed" },
            { text: "User Authentication & Admin Access" },
            { text: "3 revision rounds" },
          ],
          timeline: "Timeline: 7–14 days",
          waveVariant: "three",
          ctaLabel: "Request Quote",
        },
        {
          id: "shopify-stores",
          index: "04",
          title: "Shopify E-commerce",
          price: "$1,300+",
          priceLabel: "Starting from",
          description: "Storefront built to showcase and sell.",
          highlightsHeading: "Key scope",
          highlights: [
            { text: "Custom Shopify storefront" },
            { text: "Product & collection pages" },
            { text: "Store structure & navigation" },
            { text: "Payment gateway integration" },
            { text: "Shipping configuration" },
            { text: "Cart & checkout setup" },
            { text: "3 revision rounds" },
          ],
          timeline: "Timeline: 7–14 days",
          waveVariant: "four",
          ctaLabel: "Request Quote",
        },
      ],
      footnote:
        "Third-Party Services & Additional Costs: Third-party subscriptions, paid tools, licenses, and external service fees are covered by the client. Integrations and advanced custom functionality are scoped separately based on project requirements.",
    },
    {
      id: "web-applications-platforms",
      label: "WEB APPLICATIONS & PLATFORMS",
      shortLabel: "03 Platform Levels",
      subtitle:
        "Levels are scoped by system complexity and required functionality — not by page count.",
      items: [
        {
          id: "web-app-mvp",
          index: "Level 01",
          title: "Web App / MVP",
          price: "$2,500+",
          priceLabel: "CORE PRODUCT DEVELOPMENT",
          scopeSummary: "Initial web app to launch and validate.",
          highlightsHeading: "Level scope",
          highlights: [
            { text: "Core application features & functionality" },
            { text: "User authentication & account management" },
            { text: "Interactive user dashboard" },
            { text: "Essential database architecture" },
            { text: "Core business logic & API integration" },
            { text: "Basic admin interface" },
            { text: "4 revision rounds + staging" },
            { text: "30-day bug warranty" },
          ],
          timeline: "Timeline: 2–4 weeks",
          waveVariant: "one",
          ctaLabel: "Discuss Scope",
        },
        {
          id: "advanced-platform",
          index: "Level 02",
          title: "Advanced Platform",
          price: "$4,200+",
          priceLabel: "ADVANCED WORKFLOWS & MANAGEMENT",
          scopeSummary: "Platforms for ops, users, and workflows.",
          highlightsHeading: "Level scope",
          highlights: [
            { text: "Advanced role-based accounts & permissions" },
            { text: "Advanced user & admin dashboards" },
            { text: "Management tools & operational controls" },
            { text: "Custom APIs & third-party integrations" },
            { text: "Advanced business logic & data processing" },
            { text: "Multiple interconnected workflows" },
            { text: "Advanced data management" },
            { text: "4 revision rounds + staging" },
            { text: "30-day bug warranty" },
          ],
          timeline: "Timeline: 4–8 weeks",
          waveVariant: "two",
          ctaLabel: "Discuss Scope",
        },
        {
          id: "enterprise-portal",
          index: "Level 03",
          title: "Enterprise / Portal",
          price: "$7,000+",
          priceLabel: "COMPLEX DIGITAL SYSTEMS",
          scopeSummary: "Complex systems and multi-role portals.",
          highlightsHeading: "Level scope",
          highlights: [
            { text: "Granular roles & permissions" },
            { text: "Dedicated portals for multiple user groups" },
            { text: "Advanced authentication & access control" },
            { text: "Complex workflows & automation" },
            { text: "Advanced data architecture & management" },
            { text: "Enterprise API & third-party integrations" },
            { text: "Scalability, security & performance optimization" },
            { text: "4 revision rounds + staging" },
            { text: "30-day bug warranty" },
          ],
          timeline: "Timeline: confirmed in proposal",
          waveVariant: "three",
          ctaLabel: "Discuss Scope",
        },
      ],
      footnote:
        "Booking systems and admin dashboards are scoped within these platform levels according to complexity and requirements.",
    },
  ] satisfies ProjectPricingCategory[],
} as const;

export const WHATS_INCLUDED = {
  eyebrow: "What's Included",
  titlePrefix: "More Than Just",
  titleAccent: "Development.",
  subtitle: "Every project is approached as a complete digital solution.",
  items: [
    {
      id: "ui-ux",
      index: "01",
      label: "Custom UI/UX design.",
      icon: "palette",
    },
    {
      id: "responsive",
      index: "02",
      label: "Responsive implementation.",
      icon: "devices",
    },
    {
      id: "core-functionality",
      index: "03",
      label: "Core functionality within agreed scope.",
      icon: "layers",
    },
    {
      id: "testing-qa",
      index: "04",
      label: "Testing and quality review.",
      icon: "shield",
    },
    {
      id: "structured-revisions",
      index: "05",
      label: "Structured revisions.",
      icon: "revisions",
    },
    {
      id: "final-handover",
      index: "06",
      label: "Final handover.",
      icon: "handover",
    },
  ] satisfies IncludedItem[],
  importantLabel: "Important:",
  importantNote:
    "UI/UX is included in project delivery, not charged as a separate service.",
} as const;

export const ADDONS = {
  eyebrow: "Add-ons",
  titlePrefix: "Extend Your",
  titleAccent: "Project.",
  subtitle:
    "Additional capabilities can be scoped into your project whenever needed.",
  columnLabels: {
    addon: "Add-on",
    price: "Starting price",
  },
  items: [
    { id: "additional-language", name: "Additional Language", price: "$150+" },
    { id: "copywriting-page", name: "Copywriting / Page", price: "$50+" },
    {
      id: "additional-revision-round",
      name: "Additional Revision Round",
      price: "$50+",
    },
    { id: "additional-page", name: "Additional Page", price: "$75+" },
    {
      id: "advanced-analytics-tracking",
      name: "Advanced Analytics / Tracking",
      price: "$100+",
    },
    {
      id: "third-party-integrations",
      name: "Third-party Integrations",
      price: "Custom Quote",
      isCustom: true,
    },
  ] satisfies AddonItem[],
  footnote:
    "Add-ons are priced separately and included in the proposal according to project requirements.",
} as const;

export const MONTHLY_CARE = {
  eyebrow: "Monthly Care",
  titlePrefix: "Keep Your Digital Presence",
  titleAccent: "Running.",
  subtitle:
    "Ongoing maintenance and support to keep your website or digital product healthy after launch.",
  plans: [
    {
      id: "essential",
      index: "01",
      name: "Essential",
      price: "$70",
      cadence: "/month",
      hours: 1,
      hoursDisplay: "1 Hour",
      hoursLabel: "Monthly support",
      maxHours: 6,
      highlights: [
        "Maintenance & minor content updates",
        "Technical support (up to 1 hr / mo)",
        "UptimeRobot uptime monitoring",
        "Ideal for simple live websites",
      ],
    },
    {
      id: "growth",
      index: "02",
      name: "Growth",
      price: "$129",
      cadence: "/month",
      hours: 3,
      hoursDisplay: "3 Hours",
      hoursLabel: "Monthly support",
      maxHours: 6,
      highlights: [
        "Maintenance & minor content updates",
        "Technical support (up to 3 hrs / mo)",
        "UptimeRobot uptime monitoring",
        "Suited for evolving business sites",
      ],
      featured: true,
    },
    {
      id: "business",
      index: "03",
      name: "Business",
      price: "$249",
      cadence: "/month",
      hours: 6,
      hoursDisplay: "6 Hours",
      hoursLabel: "Shared hours",
      maxHours: 6,
      highlights: [
        "Maintenance & minor updates",
        "6 shared support hours per month",
        "UptimeRobot uptime monitoring",
        "Suited for active apps & stores",
      ],
    },
  ] satisfies MonthlyCarePlan[],
  includedHeading: "Included:",
  included: [
    "Maintenance and minor updates.",
    "Technical support within allocated hours.",
    "UptimeRobot monitoring.",
  ],
  notIncludedHeading: "Not included:",
  notIncluded: [
    "Major new features.",
    "New pages as separate development work.",
    "Full redesigns.",
    "Hosting, domains, and third-party subscriptions.",
  ],
} as const;

export const PAYMENT_STRUCTURE = {
  eyebrow: "Payment Terms",
  titlePrefix: "Simple. Clear.",
  titleAccent: "Structured.",
  subtitle:
    "Our standard payment structure is 50% upfront and 50% before final handover.",
  standardLabel: "Standard Projects",
  standardMeta: "Up to 1 month",
  milestones: [
    {
      id: "initial-deposit",
      percentage: "50%",
      title: "Initial Deposit",
      description: "Before project execution begins.",
    },
    {
      id: "final-payment",
      percentage: "50%",
      title: "Final Payment",
      description: "After completion, before final handover.",
    },
  ] satisfies PaymentMilestone[],
  milestoneTermLabel: "Projects Over One Month",
  milestoneTermMeta: "Milestone-based",
  milestoneTermNote:
    "For projects extending beyond one month, payments are divided into agreed project milestones, with each payment due upon completion of its respective milestone.",
  longTermMilestones: [
    {
      id: "milestone-01",
      index: "01",
      title: "Milestone 1",
      caption: "Agreed in proposal",
    },
    {
      id: "milestone-02",
      index: "02",
      title: "Milestone 2",
      caption: "Due upon completion",
    },
    {
      id: "milestone-03",
      index: "03",
      title: "Milestone 3",
      caption: "Due upon completion",
    },
    {
      id: "milestone-final",
      index: "04",
      title: "Final Handover",
      caption: "Final agreed payment",
    },
  ],
  note: "The payment schedule and milestone breakdown are defined in the project proposal and agreed upon before work begins. Project execution starts only after confirmation and receipt of the initial payment.",
} as const;

export const PRICING_PRINCIPLES = {
  eyebrow: "Pricing Principles",
  titlePrefix: "Clear Scope.",
  titleAccent: "No Surprises.",
  subtitle:
    "Our pricing is designed around transparency and realistic project requirements.",
  principles: [
    {
      id: "not-fixed",
      index: "01",
      statement: "Starting prices are not fixed final quotes.",
    },
    {
      id: "scope-complexity",
      index: "02",
      statement: "Final pricing depends on scope and complexity.",
    },
    {
      id: "ui-ux-included",
      index: "03",
      statement: "Design and UI/UX are included in project delivery.",
    },
    {
      id: "additional-separate",
      index: "04",
      statement: "Additional requirements are quoted separately.",
    },
    {
      id: "same-logic",
      index: "05",
      statement:
        "Pricing follows the same logic for Egyptian and international clients.",
    },
  ] satisfies PricingPrinciple[],
  thirdPartyNoteLabel: "Third-Party Services & Additional Costs:",
  thirdPartyNote:
    "Third-party subscriptions, paid tools, licenses, and external service fees are covered by the client. Integrations and advanced custom functionality are scoped separately based on project requirements.",
} as const;

export const PRICING_FAQ = {
  eyebrow: "FAQ",
  titlePrefix: "Questions Before You",
  titleAccent: "Start?",
  subtitle: "Direct answers on how projects are scoped, priced, and delivered.",
  items: [
    {
      id: "fixed-prices",
      question: "Are the listed prices fixed?",
      answer:
        "No. All listed prices are starting points, not fixed final quotes. Final pricing is determined after reviewing your project scope, requirements, and complexity, and is confirmed in writing before execution begins.",
    },
    {
      id: "cost-factors",
      question: "What determines the final project cost?",
      answer:
        "Final cost depends on your project scope and complexity, required pages or features, platform level (including booking systems and admin dashboards), and any optional add-ons such as extra languages, copywriting, analytics, or third-party integrations.",
    },
    {
      id: "ui-ux-included",
      question: "Is UI/UX design included?",
      answer:
        "Yes. Custom UI/UX design is included as part of complete project delivery — it is not charged as a separate service.",
    },
    {
      id: "additional-features",
      question: "What happens if my project needs additional features?",
      answer:
        "Additional capabilities can be scoped as add-ons or separate work. Any change outside the approved scope is evaluated for cost and timeline impact and requires written agreement before execution.",
    },
    {
      id: "custom-solution",
      question: "Can I request a custom solution?",
      answer:
        "Yes. Web applications, MVPs, booking systems, admin dashboards, portals, and third-party integrations are scoped around your requirements. Use Start Your Project to outline your goals and request a tailored proposal.",
    },
    {
      id: "payment-methods",
      question: "What payment methods and currencies do you accept?",
      answer:
        "Accepted payment methods and invoicing currency are confirmed in your written proposal before execution begins. Pricing follows the same transparent structure for both Egyptian and international clients.\n\nFor shorter projects, our standard payment structure is 50% upfront and 50% before final handover.\n\nFor projects expected to take longer than one month, payments are divided into agreed project milestones. Each milestone has a defined payment amount and due date, outlined in the proposal before work begins.",
    },
    {
      id: "monthly-care-included",
      question: "What is included in Monthly Care?",
      answer:
        "Monthly Care includes ongoing maintenance, minor updates, and technical support within your plan's allocated monthly hours: 1 hour for Essential, 3 hours for Growth, and 6 shared hours for Business.\n\nThe allocated hours can be used for maintenance tasks, minor updates, and technical support based on your plan's scope. Any work exceeding the included hours, as well as major new features, additional pages requiring separate development, full redesigns, hosting, domains, and third-party subscriptions, is not included and will be quoted separately.",
    },
    {
      id: "maintenance-after-delivery",
      question: "Can I purchase maintenance after project delivery?",
      answer:
        "Yes. Monthly Care is optional ongoing maintenance designed to keep your website or digital product healthy after launch, and you can select a plan following delivery based on your needs.",
    },
    {
      id: "project-process",
      question: "How does the project process work?",
      answer:
        "Every project follows a structured workflow, starting with discovery and requirements gathering, followed by proposal and planning, design and development, testing and review, and final delivery. Before work begins, we agree on the project scope, deliverables, timeline, responsibilities, and payment terms in writing.",
    },
    {
      id: "project-timeline",
      question: "How soon can my project be ready?",
      answer:
        "Project timelines depend on the scope, complexity, required features, and integrations. We provide an estimated timeline in your project proposal before work begins. Timely delivery also depends on receiving the required content, feedback, and approvals within the agreed schedule.",
    },
    {
      id: "content-readiness",
      question: "What if I don't have the content ready?",
      answer:
        "You can start by sharing your business details, project goals, and any materials you already have. We will define the content requirements during planning and agree on who is responsible for providing each item. Copywriting is available as an optional add-on, while delays in receiving required content may affect the project timeline.",
    },
    {
      id: "additional-revisions",
      question: "What happens if I need additional revisions?",
      answer:
        "Each project stage includes revision rounds, with each round covering one consolidated list of feedback. Requests beyond the included rounds, or changes that go beyond the originally agreed scope, may require additional fees and timeline adjustments. We will review the impact and obtain your approval before proceeding with any additional work.",
    },
  ] satisfies PricingFaqEntry[],
} as const;

export const PRICING_FINAL_CTA = {
  eyebrow: "Next Step",
  titleLineOne: "Have a Project",
  titleLineTwoPrefix: "in",
  titleLineTwoAccent: "Mind?",
  copy: "Let's define the right scope, find the right approach, and give your idea a new tone.",
  buttonLabel: "Start Your Project",
  supportingLine: "Every great digital solution starts with a conversation.",
} as const;
