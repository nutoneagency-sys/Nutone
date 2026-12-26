"use client";

import { ArrowRight, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { FOOTER_CONTACT } from "@/lib/footer";

export interface FooterContactProps {
  onStartProject: () => void;
  className?: string;
}

export function FooterContact({ onStartProject, className }: FooterContactProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-start border-t border-[var(--color-border-default)]/80 pt-8 sm:border-t-0 sm:pt-0 lg:border-l lg:border-[var(--color-border-default)]/80 lg:pl-7 xl:pl-10",
        className,
      )}
    >
      <h2 className="font-display text-[17.5px] font-semibold leading-[1.3] tracking-[-0.015em] text-navy">
        Contact Us
      </h2>

      <p className="mt-4 max-w-[220px] text-[14.5px] leading-[1.55] text-ink-secondary">
        Official channel: WhatsApp Business.
        <br />
        Replies within 24h on business days.
      </p>

      <Button
        variant="secondary"
        size="lg"
        shape="pill"
        rightIcon={
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        }
        onClick={onStartProject}
        className="group mt-5 h-12 px-7 text-[14.5px] font-medium"
      >
        Start New Project
      </Button>

      <div
        aria-hidden="true"
        className="my-6 h-px w-full max-w-[232px] bg-[var(--color-border-default)]/90"
      />

      <ul className="space-y-3 text-[14px] leading-[1.45] text-ink-secondary">
        <li className="flex items-center gap-2.5">
          <Mail
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 text-navy"
          />
          {FOOTER_CONTACT.email ? (
            <a
              href={`mailto:${FOOTER_CONTACT.email}`}
              className="nt-focus-ring rounded-[var(--radius-xs)] break-all transition-[color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:text-navy"
            >
              {FOOTER_CONTACT.email}
            </a>
          ) : (
            <span className="text-ink-muted">
              {FOOTER_CONTACT.emailPlaceholder}
            </span>
          )}
        </li>

        <li className="flex items-center gap-2.5">
          <MapPin
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 text-navy"
          />
          {FOOTER_CONTACT.location ? (
            <span>{FOOTER_CONTACT.location}</span>
          ) : (
            <span className="text-ink-muted">
              {FOOTER_CONTACT.locationPlaceholder}
            </span>
          )}
        </li>
      </ul>
    </div>
  );
}
