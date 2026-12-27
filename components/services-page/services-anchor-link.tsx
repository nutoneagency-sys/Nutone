"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import { scrollToElement } from "@/lib/scroll";

export interface ServicesAnchorLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  targetId: string;
  children: ReactNode;
}

export function ServicesAnchorLink({
  targetId,
  onClick,
  children,
  ...rest
}: ServicesAnchorLinkProps) {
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
    event.preventDefault();
    scrollToElement(targetId);
  };

  return (
    <a href={`#${targetId}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
