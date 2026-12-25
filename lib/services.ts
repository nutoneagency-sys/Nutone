export type ServiceIconName = "code" | "apps" | "design" | "backend";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  href: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    index: "01",
    title: "Websites & Landing Pages",
    description:
      "Landing pages, portfolio websites, and business & corporate sites crafted with custom UI/UX.",
    icon: "code",
    href: "/services#websites",
  },
  {
    id: "web-applications",
    index: "02",
    title: "Web Apps & Platforms",
    description:
      "Custom web applications, MVPs, and digital platforms built to scale around your goals.",
    icon: "apps",
    href: "/services#web-apps",
  },
  {
    id: "ui-ux-design",
    index: "03",
    title: "CMS & Shopify Stores",
    description:
      "Manageable CMS websites and Shopify e-commerce storefronts built for clarity and growth.",
    icon: "design",
    href: "/services#cms-shopify",
  },
  {
    id: "backend-api-integration",
    index: "04",
    title: "Booking & Admin Systems",
    description:
      "Booking & management systems and admin dashboards scoped by complexity and requirements.",
    icon: "backend",
    href: "/services#booking-systems",
  },
];
