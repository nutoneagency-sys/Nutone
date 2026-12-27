import type { Metadata } from "next";
import { FaqAmbientBackdrop } from "@/components/faq/faq-ambient-backdrop";
import { FaqCategorySection } from "@/components/faq/faq-category-section";
import { FaqFinalCtaSection } from "@/components/faq/faq-final-cta-section";
import { FaqHeroSection } from "@/components/faq/faq-hero-section";
import { FaqModalProvider } from "@/components/faq/faq-modal-context";
import { FaqScrollMotion } from "@/components/faq/faq-scroll-motion";
import { FAQ_CATEGORIES } from "@/lib/faq";
import {
  BASE_OPEN_GRAPH,
  BASE_TWITTER,
  FAQ_PAGE_DESCRIPTION,
  FAQ_PAGE_TITLE,
  SITE_NAME,
  buildFaqJsonLd,
  serializeJsonLd,
} from "@/lib/site";

export const metadata: Metadata = {
  title: FAQ_PAGE_TITLE,
  description: FAQ_PAGE_DESCRIPTION,
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: `${FAQ_PAGE_TITLE} | ${SITE_NAME}`,
    description: FAQ_PAGE_DESCRIPTION,
    url: "/faq",
  },
  twitter: {
    ...BASE_TWITTER,
    title: `${FAQ_PAGE_TITLE} | ${SITE_NAME}`,
    description: FAQ_PAGE_DESCRIPTION,
  },
};

export default function FaqPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative flex min-h-dvh w-full flex-1 flex-col outline-none"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd()),
        }}
      />
      <FaqModalProvider>
        <FaqScrollMotion>
          <FaqHeroSection />

          {/* Continuous vertical editorial flow over subtle luminous atmosphere */}
          <div className="relative w-full overflow-x-clip">
            <FaqAmbientBackdrop />
            {FAQ_CATEGORIES.map((category, index) => (
              <FaqCategorySection
                key={category.id}
                category={category}
                isFirst={index === 0}
                isLast={index === FAQ_CATEGORIES.length - 1}
                showTopDivider={index > 0}
              />
            ))}
          </div>

          <FaqFinalCtaSection />
        </FaqScrollMotion>
      </FaqModalProvider>
    </main>
  );
}
