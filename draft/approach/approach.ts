export type ApproachIconName =
  | "discovery"
  | "strategy"
  | "development"
  | "testing"
  | "delivery";

export interface ApproachStage {
  id: string;
  index: string;
  stepTitle: string;
  stepDescription: string;
  badgeLabel: string;
  cardHeadline: string;
  cardDescription: string;
  icon: ApproachIconName;
}

export const APPROACH_STAGES: ApproachStage[] = [
  {
    id: "discovery",
    index: "01",
    stepTitle: "Discovery",
    stepDescription: "We dive deep into your ideas, goals, and challenges.",
    badgeLabel: "Discovery",
    cardHeadline: "Let\u2019s Understand Your Vision.",
    cardDescription:
      "We start by exploring your goals, understanding your needs, and identifying the right opportunities.",
    icon: "discovery",
  },
  {
    id: "strategy",
    index: "02",
    stepTitle: "Strategy",
    stepDescription: "We plan the best approach for your project.",
    badgeLabel: "Strategy",
    cardHeadline: "Chart the Right Path Forward.",
    cardDescription:
      "We define clear scope, user flows, and system architecture tailored around your priorities.",
    icon: "strategy",
  },
  {
    id: "development",
    index: "03",
    stepTitle: "Development",
    stepDescription: "We build your solution with precision.",
    badgeLabel: "Development",
    cardHeadline: "Engineered for Clarity & Speed.",
    cardDescription:
      "We craft modular interfaces and reliable systems built with disciplined, modern engineering.",
    icon: "development",
  },
  {
    id: "testing",
    index: "04",
    stepTitle: "Testing",
    stepDescription: "We ensure quality, speed, and reliability.",
    badgeLabel: "Testing",
    cardHeadline: "Verified Before Launch.",
    cardDescription:
      "Every flow, viewport, and edge case is thoroughly reviewed so your product feels effortless.",
    icon: "testing",
  },
  {
    id: "delivery",
    index: "05",
    stepTitle: "Delivery",
    stepDescription: "We launch your product with a smooth handover.",
    badgeLabel: "Delivery",
    cardHeadline: "Launch & Seamless Handover.",
    cardDescription:
      "We ship your product cleanly with structured documentation and everything ready for your launch.",
    icon: "delivery",
  },
];
