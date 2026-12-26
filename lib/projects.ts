export type ProjectCategoryId =
  | "all"
  | "web-development"
  | "web-applications"
  | "ui-ux-design"
  | "backend-api-integration";

export type ProjectDisciplineId = Exclude<ProjectCategoryId, "all">;

export interface ProjectCategoryOption {
  value: ProjectCategoryId;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: ProjectDisciplineId;
  categoryLabel: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  kind: "Open Slot";
}

export const PROJECT_CATEGORIES: ProjectCategoryOption[] = [
  { value: "all", label: "All Concepts" },
  { value: "web-development", label: "Websites & E-commerce" },
  { value: "web-applications", label: "Web Apps & Systems" },
  { value: "ui-ux-design", label: "Included UI/UX" },
  { value: "backend-api-integration", label: "Integrations & Logic" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "next-project-1",
    title: "The Next One Is Yours.",
    description: "Your vision could be the next project we bring to life.",
    category: "web-development",
    categoryLabel: "YOUR TURN",
    imageSrc: "/projects/next-project.webp",
    imageAlt:
      "Translucent blue frequency wave framing a frosted glass plus tile",
    summary:
      "Our portfolio is open for new projects. Share your idea and goals to explore scope, timeline, and starting options with NUTONE.",
    highlights: [
      "Landing pages, websites, Shopify stores & web apps",
      "Six-stage workflow with written scope and milestones",
      "UI/UX & custom visual design included in delivery",
    ],
    kind: "Open Slot",
  },
  {
    id: "next-project-2",
    title: "The Next One Is Yours.",
    description: "Your vision could be the next project we bring to life.",
    category: "web-development",
    categoryLabel: "YOUR TURN",
    imageSrc: "/projects/next-project.webp",
    imageAlt:
      "Translucent blue frequency wave framing a frosted glass plus tile",
    summary:
      "Our portfolio is open for new projects. Share your idea and goals to explore scope, timeline, and starting options with NUTONE.",
    highlights: [
      "Landing pages, websites, Shopify stores & web apps",
      "Six-stage workflow with written scope and milestones",
      "UI/UX & custom visual design included in delivery",
    ],
    kind: "Open Slot",
  },
  {
    id: "next-project-3",
    title: "The Next One Is Yours.",
    description: "Your vision could be the next project we bring to life.",
    category: "web-development",
    categoryLabel: "YOUR TURN",
    imageSrc: "/projects/next-project.webp",
    imageAlt:
      "Translucent blue frequency wave framing a frosted glass plus tile",
    summary:
      "Our portfolio is open for new projects. Share your idea and goals to explore scope, timeline, and starting options with NUTONE.",
    highlights: [
      "Landing pages, websites, Shopify stores & web apps",
      "Six-stage workflow with written scope and milestones",
      "UI/UX & custom visual design included in delivery",
    ],
    kind: "Open Slot",
  },
];

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategoryId
): ProjectItem[] {
  if (category === "all") return projects;
  return projects.filter((project) => project.category === category);
}

export function chunkProjects(
  projects: ProjectItem[],
  pageSize: number
): ProjectItem[][] {
  const safeSize = Math.max(1, pageSize);
  const pages: ProjectItem[][] = [];
  for (let i = 0; i < projects.length; i += safeSize) {
    pages.push(projects.slice(i, i + safeSize));
  }
  return pages;
}

export function formatCounter(value: number): string {
  return String(value).padStart(2, "0");
}
