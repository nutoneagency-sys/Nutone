"use client";

import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { FinalCtaProjectModal } from "@/components/final-cta/final-cta-project-modal";
import {
  FOOTER_COLUMNS,
  type FooterInfoItem,
  type FooterLinkItem,
} from "@/lib/footer";
import { scrollToElement, scrollToTop } from "@/lib/scroll";
import { FooterBackdrop } from "./footer/footer-backdrop";
import { FooterBottomBar } from "./footer/footer-bottom-bar";
import { FooterBrand } from "./footer/footer-brand";
import { FooterContact } from "./footer/footer-contact";
import { FooterInfoModal } from "./footer/footer-info-modal";
import { FooterLinkColumn } from "./footer/footer-link-column";

export function Footer() {
  const pathname = usePathname();
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [activeInfo, setActiveInfo] = useState<FooterInfoItem | null>(null);

  if (pathname?.startsWith("/design-system")) {
    return null;
  }

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      scrollToTop();
    }
  };

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: Extract<FooterLinkItem, { kind: "link" }>,
  ) => {
    if (pathname !== "/" || !item.scrollTarget) return;

    event.preventDefault();
    if (item.scrollTarget === "top") {
      scrollToTop();
    } else {
      scrollToElement(item.scrollTarget);
    }
  };

  const handleStartProjectFromInfo = () => {
    setActiveInfo(null);
    setProjectModalOpen(true);
  };

  return (
    <>
      <footer
        aria-label="NUTONE footer"
        className="relative z-10 w-full overflow-x-clip bg-transparent"
      >
        <FooterBackdrop />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14 xl:px-16">
          <div className="grid grid-cols-2 gap-x-6 gap-y-9 pb-10 pt-12 sm:gap-x-10 sm:gap-y-12 sm:pb-12 sm:pt-20 lg:grid-cols-[minmax(0,1.48fr)_minmax(0,0.82fr)_minmax(0,0.9fr)_minmax(0,0.84fr)_minmax(0,1.16fr)] lg:gap-0 lg:pb-14 lg:pt-24">
            <div className="col-span-2 lg:col-span-1">
              <FooterBrand
                onLogoClick={handleLogoClick}
                onInfoSelect={setActiveInfo}
              />
            </div>

            {FOOTER_COLUMNS.map((column) => (
              <FooterLinkColumn
                key={column.id}
                column={column}
                onLinkClick={handleLinkClick}
                onStartProject={() => setProjectModalOpen(true)}
                onInfoSelect={setActiveInfo}
                className={
                  column.id === "resources"
                    ? "col-span-2 sm:col-span-1"
                    : undefined
                }
                listClassName={
                  column.id === "resources"
                    ? "grid w-full grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:w-auto sm:flex-col sm:gap-3.5"
                    : undefined
                }
              />
            ))}

            <FooterContact
              onStartProject={() => setProjectModalOpen(true)}
              className="col-span-2 sm:col-span-1"
            />
          </div>

          <FooterBottomBar onInfoSelect={setActiveInfo} />
        </div>
      </footer>

      <FinalCtaProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />

      <FooterInfoModal
        item={activeInfo}
        onClose={() => setActiveInfo(null)}
        onStartProject={handleStartProjectFromInfo}
      />
    </>
  );
}
