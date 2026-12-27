import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { GlassPanel } from "@/components/ui";
import {
  IS_NON_PROD_DEPLOY,
  SITE_NAME,
  buildSocialMetadata,
} from "@/lib/site";

const NOT_FOUND_TITLE = "Page Not Found";
const NOT_FOUND_DESCRIPTION =
  "The page you requested could not be found. Return to the NUTONE homepage to explore our services, process, and portfolio.";

export const metadata: Metadata = {
  title: NOT_FOUND_TITLE,
  description: NOT_FOUND_DESCRIPTION,
  robots: IS_NON_PROD_DEPLOY
    ? {
        index: false,
        follow: false,
        nocache: true,
      }
    : {
        index: false,
        follow: true,
      },
  ...buildSocialMetadata({
    title: `${NOT_FOUND_TITLE} | ${SITE_NAME}`,
    description: NOT_FOUND_DESCRIPTION,
  }),
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex min-h-dvh w-full flex-1 items-center justify-center px-5 pb-20 pt-28 outline-none sm:px-8"
    >
      <GlassPanel
        as="section"
        aria-labelledby="not-found-heading"
        elevation="panel"
        className="mx-auto flex w-full max-w-[600px] flex-col items-center px-6 py-12 text-center sm:px-10 sm:py-16"
      >
        <p className="inline-flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-signal-blue">
          <span aria-hidden="true" className="h-px w-8 bg-signal-blue/70" />
          <span>Error 404</span>
          <span aria-hidden="true" className="h-px w-8 bg-signal-blue/70" />
        </p>

        <h1
          id="not-found-heading"
          className="mt-4 font-display text-[clamp(2rem,4.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-navy"
        >
          Page Not <span className="text-signal-blue">Found.</span>
        </h1>

        <p className="mt-4 max-w-[420px] text-[15px] font-medium leading-[1.6] text-ink-secondary sm:text-[16.5px]">
          This route does not exist or has moved. Return to the NUTONE homepage
          to explore our web development services, workflow, and open project
          slots.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <Link
            href="/"
            className="nt-focus-ring nt-btn-secondary-surface group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-[var(--radius-pill)] border border-transparent px-7 text-[14.5px] font-medium text-white select-none"
          >
            <ArrowLeft
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:-translate-x-0.5"
            />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/#services"
            className="nt-focus-ring group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-pill)] border border-navy/25 bg-white/75 px-6 text-[14.5px] font-medium text-navy transition-[color,background-color,border-color,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-frequency)] hover:border-signal-blue hover:bg-white hover:text-signal-blue select-none"
          >
            <span>Explore Services</span>
            <ArrowRight
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-[var(--duration-base)] ease-[var(--ease-frequency)] group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </GlassPanel>
    </main>
  );
}
