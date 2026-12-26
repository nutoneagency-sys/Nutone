export interface ApproachProcessStage {
  id: string;
  index: string;
  total: string;
  title: string;
  description: string;
  bullets: string[];
  outcome: string;
  side: "left" | "right";
}

export const APPROACH_PROCESS_STAGES: ApproachProcessStage[] = [
  {
    id: "client-contact-discovery",
    index: "01",
    total: "06",
    title: "Client Contact & Discovery",
    description:
      "We start by understanding your business, problem, vision, and project goals before proposing any solution.",
    bullets: [
      "First contact via WhatsApp Business.",
      "Exploring your vision and audience.",
      "Identifying key business needs.",
    ],
    outcome: "Initial understanding of your goals and needs.",
    side: "left",
  },
  {
    id: "requirements-proposal",
    index: "02",
    total: "06",
    title: "Requirements & Proposal",
    description:
      "We document your Project Brief plus functional and technical requirements to define scope, pricing, and timeline.",
    bullets: [
      "Documenting functional & technical specs.",
      "Defining scope and any project add-ons.",
      "Agreeing price, terms, and timeline.",
    ],
    outcome: "A clear proposal before any build begins.",
    side: "right",
  },
  {
    id: "onboarding-planning",
    index: "03",
    total: "06",
    title: "Onboarding & Planning",
    description:
      "Execution starts only after written agreement on scope, price, timeline, and payment schedule plus receipt of the initial payment.",
    bullets: [
      "Formal agreement & initial payment (50% or milestone 1).",
      "Organizing Notion, GitHub, and Drive.",
      "Finalizing milestones and assets.",
    ],
    outcome: "A signed, structured roadmap ready to execute.",
    side: "left",
  },
  {
    id: "design-development",
    index: "04",
    total: "06",
    title: "Design & Development",
    description:
      "We design and build your product with UI/UX included, within the agreed scope and structured revision rounds.",
    bullets: [
      "Custom UI/UX included in delivery.",
      "Developing core features and flows.",
      "Structured revision rounds per package.",
    ],
    outcome: "A built digital product ready for review.",
    side: "right",
  },
  {
    id: "testing-review",
    index: "05",
    total: "06",
    title: "Testing & Review",
    description:
      "We test functionality, design, and user experience across devices, then present the build for written approval.",
    bullets: [
      "Testing flows across screen sizes.",
      "Reviewing design and user experience.",
      "Documenting feedback and approvals.",
    ],
    outcome: "A reviewed product approved for delivery.",
    side: "left",
  },
  {
    id: "delivery-handover",
    index: "06",
    total: "06",
    title: "Delivery & Handover",
    description:
      "Following final payment (50% or final milestone), we hand over files, agreed access, and ownership of the delivered code.",
    bullets: [
      "Final payment prior to handover.",
      "Code ownership and access transferred.",
      "30-day bug warranty within scope.",
    ],
    outcome: "Launched product with optional Monthly Care.",
    side: "right",
  },
];
