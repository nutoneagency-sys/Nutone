export type WhyUsIconName =
  | "excellence"
  | "innovation"
  | "quality"
  | "human"
  | "transparency";

export interface WhyUsItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  icon: WhyUsIconName;
  modalDescription: string;
  highlights: string[];
  note: string;
}

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: "excellence",
    index: "01",
    title: "Excellence",
    subtitle: "Striving for thoughtful, high-quality outcomes.",
    icon: "excellence",
    modalDescription:
      "NUTONE is committed to delivering exceptional, high-quality work through careful thinking, attention to detail, and a commitment to continuous improvement.",
    highlights: [
      "We don't simply execute requirements; we think about how to deliver the best possible outcome.",
      "We prioritize quality across design, code, and user experience.",
      "We review and refine our work to ensure it meets the standards we aim to achieve.",
    ],
    note: "Our goal isn't just to finish a project; it's to deliver it at the highest quality we can.",
  },
  {
    id: "purposeful-innovation",
    index: "02",
    title: "Purposeful Innovation",
    subtitle: "Technology driven by meaningful goals.",
    icon: "innovation",
    modalDescription:
      "Using technology and innovation to solve real problems and achieve clear objectives, rather than adopting the latest technologies simply because they are trending.",
    highlights: [
      "We don't add features just because they're trending.",
      "We choose technologies that best fit each project's needs.",
      "We focus on how digital solutions can save time, improve user experiences, and support business growth.",
    ],
    note: "We don't use technology just to appear advanced; we use it to make a meaningful difference.",
  },
  {
    id: "quality-without-compromise",
    index: "03",
    title: "Quality Without Compromise",
    subtitle: "Attention to detail in every build.",
    icon: "quality",
    modalDescription:
      "Maintaining high standards throughout every stage of a project without sacrificing quality simply to save time or reduce costs.",
    highlights: [
      "We pay attention to both visual and functional details.",
      "We write clean, organized, and maintainable code.",
      "We thoroughly test functionality before delivery.",
      "We don't overlook known issues or deliver unfinished work.",
    ],
    note: "Quality isn't an extra feature we provide when time allows; it's a fundamental part of everything we build.",
  },
  {
    id: "human-centered-thinking",
    index: "04",
    title: "Human-Centered Thinking",
    subtitle: "Your users and business goals come first.",
    icon: "human",
    modalDescription:
      "Designing solutions with the people who will use them and the business goals they need to support in mind.",
    highlights: [
      "We understand users before designing interfaces.",
      "We make websites and applications intuitive and easy to use.",
      "We balance the needs of the business with those of its end users.",
      "We avoid unnecessary complexity.",
    ],
    note: "We don't design something just because it looks good to us; we design it to be useful, accessible, and meaningful to the people who use it.",
  },
  {
    id: "transparency",
    index: "05",
    title: "Transparency",
    subtitle: "Clear communication, pricing, scope, and terms.",
    icon: "transparency",
    modalDescription:
      "Maintaining honesty and clarity in every client interaction, from the initial conversation through final project delivery.",
    highlights: [
      "We communicate pricing and project scope clearly.",
      "Clients understand exactly what is included and what is not.",
      "We explain any changes that may affect project costs or timelines.",
      "We don't hide problems or make unrealistic promises.",
    ],
    note: "Our clients should always understand what we're building, how much it costs, how long it will take, and what is expected from both sides.",
  },
];
