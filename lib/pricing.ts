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

export interface ProjectPricingItem {
  id: string;
  index: string;
  title: string;
  price: string;
  priceLabel?: string;
  description?: string;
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
    "Clear starting points for your next digital project. Every solution is scoped around your goals, requirements, and the value it brings to your business.",
  supportingNote: "All prices are starting from, not fixed quotes.",
  primaryCta: "Explore Starting Points",
  secondaryCta: "Start Your Project",
  visualCaption: "Indicative starting points by scope & complexity",
  waveNodes: [
    { id: "node-landing", label: "Landing Page", price: "$250+", t: 0.08, align: "left" },
    { id: "node-business", label: "Business Site", price: "$600+", t: 0.28, align: "center" },
    { id: "node-cms", label: "Website + CMS", price: "$1,200+", t: 0.49, align: "center" },
    { id: "node-mvp", label: "Web App / MVP", price: "$2,500+", t: 0.71, align: "center" },
    { id: "node-enterprise", label: "Enterprise / Portal", price: "$4,500+", t: 0.92, align: "right" },
  ] satisfies PricingHeroWaveNode[],
} as const;

export const PROJECT_PRICING = {
  eyebrow: "Project Pricing",
  titlePrefix: "Choose Your",
  titleAccent: "Starting Point.",
  subtitle:
    "Explore our core digital solutions, with pricing based on project scope and complexity.",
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
          description: "Portfolio Websites included.",
          waveVariant: "one",
          ctaLabel: "Request Quote",
        },
        {
          id: "business-websites",
          index: "02",
          title: "Business Websites",
          price: "$600+",
          priceLabel: "Starting from",
          description: "Corporate & business websites.",
          waveVariant: "two",
          ctaLabel: "Request Quote",
        },
        {
          id: "website-cms",
          index: "03",
          title: "Website + CMS",
          price: "$1,200+",
          priceLabel: "Starting from",
          description: "Website with management dashboard.",
          waveVariant: "three",
          ctaLabel: "Request Quote",
        },
        {
          id: "shopify-stores",
          index: "04",
          title: "Shopify Stores",
          price: "$1,300+",
          priceLabel: "Starting from",
          description: "E-commerce storefronts.",
          waveVariant: "four",
          noteHref: "#shopify-clarification",
          noteLabel: "See Shopify scope note",
          ctaLabel: "Request Quote",
        },
      ],
    },
    {
      id: "web-applications-platforms",
      label: "WEB APPLICATIONS & PLATFORMS",
      shortLabel: "03 Platform Levels",
      items: [
        {
          id: "web-app-mvp",
          index: "Level 01",
          title: "Web App / MVP — Level 1",
          price: "$2,500+",
          priceLabel: "Starting from",
          waveVariant: "one",
          ctaLabel: "Discuss Scope",
        },
        {
          id: "advanced-platform",
          index: "Level 02",
          title: "Advanced Platform",
          price: "$3,000–$3,800+",
          priceLabel: "Starting range",
          waveVariant: "two",
          ctaLabel: "Discuss Scope",
        },
        {
          id: "enterprise-portal",
          index: "Level 03",
          title: "Enterprise / Portal",
          price: "$4,500+",
          priceLabel: "Starting from",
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
  eyebrow: "Payment Structure",
  titlePrefix: "Simple. Clear.",
  titleAccent: "Structured.",
  subtitle: "A straightforward payment structure for every project.",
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
  note: "Project execution begins only after the scope, price, timeline, and agreement are confirmed and the deposit is received.",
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
  shopifyClarificationLabel: "Shopify scope clarification:",
  shopifyClarification:
    "Payment gateway setup, shipping configuration, and cart/checkout setup are excluded from the standard Shopify scope unless separately agreed.",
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
        "Accepted payment methods and invoicing currency are confirmed inside your written proposal before execution begins. Pricing follows the same transparent logic for both Egyptian and international clients, structured as a 50% initial deposit and 50% final payment before handover.",
    },
    {
      id: "monthly-care-included",
      question: "What is included in Monthly Care?",
      answer:
        "Monthly Care covers maintenance and minor updates, technical support within your plan's allocated monthly hours (1, 3, or 6 shared hours), and UptimeRobot monitoring. Major new features, new pages as separate development work, full redesigns, and hosting, domains, or third-party subscriptions are not included.",
    },
    {
      id: "maintenance-after-delivery",
      question: "Can I purchase maintenance after project delivery?",
      answer:
        "Yes. Monthly Care is optional ongoing maintenance designed to keep your website or digital product healthy after launch, and you can select a plan following delivery based on your needs.",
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
