"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { scrollToElement, scrollToTop } from "@/lib/scroll";

export interface SectionLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  scrollTarget?: "top" | string;
  children: ReactNode;
}

export function SectionLink({
  href,
  scrollTarget,
  onClick,
  children,
  ...rest
}: SectionLinkProps) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    if (pathname !== "/" || !scrollTarget) return;

    event.preventDefault();
    if (scrollTarget === "top") {
      scrollToTop();
    } else {
      scrollToElement(scrollTarget);
    }
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
