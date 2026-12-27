import type { FooterInfoItem } from "./footer";

export interface NavDropOrigin {
  x: number;
  y: number;
}

export type SiteNavLink =
  | {
      kind: "link";
      id: string;
      label: string;
      href: string;
      scrollTarget?: "top" | string;
    }
  | {
      kind: "info";
      id: string;
      label: string;
      info: FooterInfoItem;
    };

export type SiteNavItem =
  | {
      kind: "link";
      id: string;
      index: string;
      label: string;
      href: string;
      scrollTarget?: "top" | string;
    }
  | {
      kind: "info";
      id: string;
      index: string;
      label: string;
      info: FooterInfoItem;
    };

export const SITE_NAV_ITEMS: SiteNavItem[] = [
  {
    kind: "link",
    id: "home",
    index: "01",
    label: "Home",
    href: "/",
    scrollTarget: "top",
  },
  {
    kind: "link",
    id: "about",
    index: "02",
    label: "About Us",
    href: "/#about",
    scrollTarget: "about",
  },
  {
    kind: "link",
    id: "services",
    index: "03",
    label: "Services",
    href: "/services",
  },
  {
    kind: "link",
    id: "work",
    index: "04",
    label: "Work",
    href: "/#work-showcase",
    scrollTarget: "work-showcase",
  },
  {
    kind: "link",
    id: "pricing",
    index: "05",
    label: "Pricing",
    href: "/pricing",
  },
];

export const SITE_SECONDARY_NAV_ITEMS: SiteNavLink[] = [
  {
    kind: "link",
    id: "faq",
    label: "FAQ",
    href: "/faq",
  },
  {
    kind: "link",
    id: "contact",
    label: "Contact Us",
    href: "/#final-cta",
    scrollTarget: "final-cta",
  },
];

/**
 * Determines which navigation item corresponds to the current scroll position
 * on the homepage. Iterates in DOM order so tall pinned sections (like Our Work)
 * stay active through intermediate sections until the next nav target enters.
 */
export function resolveActiveNavId(pathname: string | null): string | null {
  if (pathname === "/services") return "services";
  if (pathname === "/pricing") return "pricing";
  if (pathname === "/faq") return "faq";
  if (pathname !== "/") return null;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return "home";
  }

  const threshold = window.innerHeight * 0.42;
  let activeId = "home";

  for (const item of SITE_NAV_ITEMS) {
    if (item.kind !== "link" || !item.scrollTarget || item.scrollTarget === "top") {
      continue;
    }
    const section = document.getElementById(item.scrollTarget);
    if (!section) continue;
    if (section.getBoundingClientRect().top <= threshold) {
      activeId = item.id;
    }
  }

  return activeId;
}
