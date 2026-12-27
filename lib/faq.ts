import { PRICING_FAQ } from "./pricing";

export type FaqCategoryId =
  | "faq-process"
  | "faq-scope"
  | "faq-technical"
  | "faq-ownership"
  | "faq-pricing";

export interface FaqRelatedLink {
  label: string;
  href: string;
}

export interface FaqQuestionItem {
  id: string;
  question: string;
  answer: string;
  relatedLink?: FaqRelatedLink;
}

export interface FaqCategoryData {
  id: FaqCategoryId;
  index: string;
  labelPrefix: string;
  labelCount: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix?: string;
  defaultOpenFirst?: boolean;
  items: FaqQuestionItem[];
}

export const PRICING_FAQ_LINKS: Partial<Record<string, FaqRelatedLink>> = {
  "fixed-prices": {
    label: "View starting prices & packages",
    href: "/pricing#project-pricing",
  },
  "additional-features": {
    label: "Explore available add-ons",
    href: "/pricing#add-ons",
  },
  "payment-methods": {
    label: "Review payment structure",
    href: "/pricing#payment-structure",
  },
  "monthly-care-included": {
    label: "Compare Monthly Care plans",
    href: "/pricing#monthly-care",
  },
};

export const FAQ_CATEGORIES: FaqCategoryData[] = [
  {
    id: "faq-process",
    index: "01",
    labelPrefix: "01 — PROJECT PROCESS & COLLABORATION",
    labelCount: "· 4 QUESTIONS",
    titlePrefix: "Working Together,",
    titleAccent: "Step by Step.",
    defaultOpenFirst: true,
    items: [
      {
        id: "how-to-start",
        question: "How do I start a project with NUTONE?",
        answer:
          "Start by reaching out through our Start a Project form to share your goals, needs, and any materials you already have. From there, NUTONE follows a structured workflow covering discovery, requirements, proposal, planning, design and development, testing and review, and final delivery and handover. Before execution begins, scope, deliverables, timeline, responsibilities, and payment terms are confirmed in writing.",
        relatedLink: {
          label: "Explore our 6-stage process",
          href: "/#process",
        },
      },
      {
        id: "complete-idea",
        question:
          "Do I need to have a complete project idea before contacting you?",
        answer:
          "No, you do not need a fully defined project idea before reaching out. You can start with a general goal, a business need, or an early concept, and our initial discovery discussion will help clarify your objectives, priorities, and requirements before anything is scoped into a proposal.",
      },
      {
        id: "client-involvement",
        question: "Will I be involved throughout the development process?",
        answer:
          "Yes. Clients participate throughout the project through agreed feedback cycles, reviews, and approvals at key stages. Defining what is needed at each step helps keep direction aligned and ensures the finished product reflects your goals.",
      },
      {
        id: "communication-channel",
        question: "How will we communicate during the project?",
        answer:
          "WhatsApp Business is NUTONE's official communication channel for project discussions, updates, and ongoing coordination. Any important decisions, scope confirmations, and approvals should be documented in writing so both sides share a clear record throughout the project.",
      },
    ],
  },
  {
    id: "faq-scope",
    index: "02",
    labelPrefix: "02 — PROJECT SCOPE & FLEXIBILITY",
    labelCount: "· 3 QUESTIONS",
    titlePrefix: "Solutions That Adapt to",
    titleAccent: "Your Business.",
    items: [
      {
        id: "different-industries",
        question: "Do you work with clients from different industries?",
        answer:
          "Yes. NUTONE works with startups, entrepreneurs, small businesses, and growing businesses across a wide range of industries rather than locking into a single vertical. Each project is shaped around the specific goals, audience, and operational needs of the business.",
      },
      {
        id: "third-party-integrations",
        question: "Can you integrate third-party services into my project?",
        answer:
          "Yes, third-party integrations are possible when they are technically suitable for your solution and included in the agreed project scope. During planning, we review the tools or services your business relies on and confirm how each integration fits into the proposal.",
        relatedLink: {
          label: "See add-ons & integration scoping",
          href: "/pricing#add-ons",
        },
      },
      {
        id: "expand-project",
        question: "Can my project be expanded as my business grows?",
        answer:
          "Yes. Projects can be expanded later as your business needs evolve. New features or major changes outside the original agreement may require a separate scope, estimate, and timeline, confirmed in writing before work begins.",
      },
    ],
  },
  {
    id: "faq-technical",
    index: "03",
    labelPrefix: "03 — TECHNICAL & PROJECT DELIVERY",
    labelCount: "· 4 QUESTIONS",
    titlePrefix: "Built for",
    titleAccent: "Real-World",
    titleSuffix: "Use.",
    items: [
      {
        id: "responsive-devices",
        question: "Will my website work on mobile devices and tablets?",
        answer:
          "Yes. Responsive implementation is part of NUTONE's project delivery approach, ensuring your website or digital product works smoothly across desktop, tablet, and mobile screens. Layouts are considered intentionally for each screen size rather than simply scaled down.",
      },
      {
        id: "manage-content",
        question: "Will I be able to manage my website content?",
        answer:
          "Content management capabilities depend on the selected solution. When your project requires ongoing self-service updates—such as editing pages, media, or articles—a CMS can be included within the agreed project scope, confirmed during planning and documented in the proposal.",
        relatedLink: {
          label: "Explore CMS & website services",
          href: "/#services",
        },
      },
      {
        id: "domain-and-hosting",
        question: "Do you provide domain and hosting services?",
        answer:
          "Domain and hosting arrangements depend on your project requirements and are agreed during planning rather than bundled as free services. External domains, hosting accounts, paid tools, and third-party subscriptions are covered separately by the client and documented in the proposal.",
      },
      {
        id: "seo-optimization",
        question: "Will my website be optimized for search engines?",
        answer:
          "SEO foundations and on-page SEO are included according to the selected package and agreed scope—such as clear heading structure, titles, meta descriptions, and sitemap setup where applicable. Because search rankings depend on many factors beyond development, we focus on solid foundations and do not promise specific rankings.",
      },
    ],
  },
  {
    id: "faq-ownership",
    index: "04",
    labelPrefix: "04 — OWNERSHIP, SUPPORT & MAINTENANCE",
    labelCount: "· 3 QUESTIONS",
    titlePrefix: "Beyond",
    titleAccent: "Launch.",
    items: [
      {
        id: "source-code-ownership",
        question: "Who owns the source code after project completion?",
        answer:
          "The client owns the delivered project code after completion. Ownership remains subject to any third-party licenses, external services, platforms, or components incorporated into the project, each governed by its own terms.",
      },
      {
        id: "after-delivery",
        question: "What happens after my project is delivered?",
        answer:
          "After delivery, you receive the agreed deliverables and handover information outlined in the proposal. For Web Applications & Platforms (Level 01–Level 03), a 30-day bug warranty applies after delivery within the agreed scope. Any ongoing maintenance, minor updates, or technical support is handled separately through optional Monthly Care plans or separately agreed work.",
        relatedLink: {
          label: "Compare Monthly Care plans",
          href: "/pricing#monthly-care",
        },
      },
      {
        id: "portfolio-showcase",
        question: "Can NUTONE showcase my project in its portfolio?",
        answer:
          "NUTONE may showcase completed projects in its portfolio after launch. If you prefer a different arrangement—such as keeping a project private or limiting how it is presented—that can be agreed in writing ahead of launch.",
        relatedLink: {
          label: "View selected work",
          href: "/#work-showcase",
        },
      },
    ],
  },
  {
    id: "faq-pricing",
    index: "05",
    labelPrefix: "05 — PRICING, PAYMENTS & REVISIONS",
    labelCount: `· ${PRICING_FAQ.items.length} QUESTIONS`,
    titlePrefix: "Pricing, Scope &",
    titleAccent: "Terms.",
    items: PRICING_FAQ.items.map((item) => ({
      id: `pricing-${item.id}`,
      question: item.question,
      answer: item.answer,
      relatedLink: PRICING_FAQ_LINKS[item.id],
    })),
  },
];

const TOTAL_FAQ_QUESTIONS = FAQ_CATEGORIES.reduce(
  (sum, category) => sum + category.items.length,
  0,
);

export const FAQ_HERO = {
  eyebrow: "FREQUENTLY ASKED QUESTIONS",
  titleLineOne: "Everything You",
  titleLineTwoPrefix: "Need to",
  titleLineTwoAccent: "Know.",
  subtitle:
    "From the first conversation to the final delivery, find answers about how we work, what to expect, and how we bring your ideas to life.",
  primaryCta: "Start a Project",
  secondaryCta: "Explore Our Services",
  servicesHref: "/#services",
  totalTopicsLabel: `${FAQ_CATEGORIES.length} Topics`,
  totalQuestionsLabel: `${TOTAL_FAQ_QUESTIONS} Answers`,
} as const;

export const FAQ_FINAL_CTA = {
  eyebrow: "LET'S TALK",
  titlePrefix: "Have Something",
  titleLineTwoPrefix: "Else in",
  titleAccent: "Mind?",
  description:
    "Every project is different. If you couldn't find the answer you're looking for, let's talk about your idea and figure out the right way forward.",
  primaryCta: "Start a Project",
  supportingPrefix: "Have a general question?",
  contactLabel: "Contact NUTONE.",
  contactHref: "/#final-cta",
} as const;
