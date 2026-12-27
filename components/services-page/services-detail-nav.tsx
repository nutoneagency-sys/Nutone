"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import {
  SERVICE_OVERVIEW_CATEGORIES,
  type ServiceGroupId,
} from "@/lib/services-page";
import { ServicesAnchorLink } from "./services-anchor-link";

export function ServicesDetailNav() {
  const [activeGroupId, setActiveGroupId] =
    useState<ServiceGroupId>("websites");

  useEffect(() => {
    const groupNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-service-group]"),
    );
    if (groupNodes.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        const topEntry = visible[0];
        const nextId = topEntry?.target.getAttribute(
          "data-service-group",
        ) as ServiceGroupId | null;
        if (nextId) {
          setActiveGroupId(nextId);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0, 0.1],
      },
    );

    groupNodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Detailed service groups"
      className="relative z-10 -mx-5 border-y border-navy/8 bg-white/80 px-5 backdrop-blur-[var(--blur-glass-md)] sm:-mx-8 sm:px-8 lg:mx-0 lg:rounded-[var(--radius-pill)] lg:border lg:border-white/90 lg:bg-white/68 lg:px-2 lg:py-2 lg:shadow-[0_12px_32px_-16px_rgba(36,68,162,0.16),inset_0_1px_0_rgba(255,255,255,0.96)]"
    >
      <ul className="flex items-center gap-1.5 overflow-x-auto py-2.5 [scrollbar-width:none] sm:gap-2 lg:justify-between lg:py-0 [&::-webkit-scrollbar]:hidden">
        {SERVICE_OVERVIEW_CATEGORIES.map((category) => {
          const isActive = category.id === activeGroupId;
          return (
            <li key={category.id} className="shrink-0 lg:flex-1">
              <ServicesAnchorLink
                targetId={category.anchorId}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "nt-focus-ring flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)] px-4 py-2 text-[12.5px] font-semibold tracking-[0.01em] transition-[color,background-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] sm:text-[13px]",
                  isActive
                    ? "bg-navy text-white shadow-[0_8px_20px_-8px_rgba(11,15,26,0.42)]"
                    : "text-ink-secondary hover:bg-white/80 hover:text-navy",
                )}
              >
                <span
                  className={cn(
                    "font-sans text-[10.5px] font-semibold tabular-nums",
                    isActive ? "text-signal-blue-300" : "text-signal-blue",
                  )}
                >
                  {category.letter}
                </span>
                <span>{category.title}</span>
              </ServicesAnchorLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
