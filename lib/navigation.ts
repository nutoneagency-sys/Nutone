export interface NavDropOrigin {
  x: number;
  y: number;
}

export interface SiteNavLink {
  id: string;
  label: string;
  href: string;
}

export interface SiteNavItem {
  id: string;
  index: string;
  label: string;
  href: string;
  scrollTarget?: "top" | string;
}

export const SITE_NAV_ITEMS: SiteNavItem[] = [
  {
    id: "home",
    index: "01",
    label: "Home",
    href: "/",
    scrollTarget: "top",
  },
  {
    id: "about",
    index: "02",
    label: "About Us",
    href: "/#about",
    scrollTarget: "about",
  },
  {
    id: "services",
    index: "03",
    label: "Services",
    href: "/#services",
    scrollTarget: "services",
  },
  {
    id: "work",
    index: "04",
    label: "Work",
    href: "/#work-showcase",
    scrollTarget: "work-showcase",
  },
  {
    id: "pricing",
    index: "05",
    label: "Pricing",
    href: "/pricing",
  },
];

export const SITE_SECONDARY_NAV_ITEMS: SiteNavLink[] = [
  {
    id: "faq",
    label: "FAQ",
    href: "/faq",
  },
  {
    id: "contact",
    label: "Contact Us",
    href: "/contact",
  },
];

/**
 * Determines which navigation item corresponds to the current scroll position
 * on the homepage. Iterates in DOM order so tall pinned sections (like Our Work)
 * stay active through intermediate sections until the next nav target enters.
 */
export function resolveActiveNavId(pathname: string | null): string | null {
  if (pathname !== "/") return null;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return "home";
  }

  const threshold = window.innerHeight * 0.42;
  let activeId = "home";

  for (const item of SITE_NAV_ITEMS) {
    if (!item.scrollTarget || item.scrollTarget === "top") continue;
    const section = document.getElementById(item.scrollTarget);
    if (!section) continue;
    if (section.getBoundingClientRect().top <= threshold) {
      activeId = item.id;
    }
  }

  return activeId;
}
