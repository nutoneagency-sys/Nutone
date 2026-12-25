"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ensureGsapRegistered,
  gsap,
  scheduleScrollTriggerRefresh,
} from "@/lib/gsap";
import {
  PROJECTS,
  filterProjects,
  type ProjectCategoryId,
  type ProjectItem,
} from "@/lib/projects";
import { WorkCarousel } from "./work-carousel";
import { WorkControls } from "./work-controls";
import { WorkDetailModal } from "@/components/work-showcase/work-detail-modal";
import { WorkFilters } from "./work-filters";
import { WorkGlassOrbs } from "./work-glass-orbs";
import { WorkHeader } from "./work-header";

ensureGsapRegistered();

function getItemsPerPage(): number {
  if (typeof window === "undefined") return 3;
  if (window.matchMedia("(min-width: 1024px)").matches) return 3;
  if (window.matchMedia("(min-width: 640px)").matches) return 2;
  return 1;
}

export function WorkSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategoryId>("all");
  const [activePage, setActivePage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [expanded, setExpanded] = useState(false);
  const [animateMount, setAnimateMount] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const sectionRef = useRef<HTMLElement | null>(null);
  const didMountRefreshRef = useRef(false);
  const hasEnteredRef = useRef(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const tabletQuery = window.matchMedia("(min-width: 640px)");

    const syncPageSize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    syncPageSize();
    desktopQuery.addEventListener("change", syncPageSize);
    tabletQuery.addEventListener("change", syncPageSize);

    return () => {
      desktopQuery.removeEventListener("change", syncPageSize);
      tabletQuery.removeEventListener("change", syncPageSize);
    };
  }, []);

  // Section entrance timeline + scroll-scrubbed horizontal carousel glide
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ensureGsapRegistered();
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1023px)",
        reduceMotion: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions ?? {};
        const targets = [
          "[data-work-header]",
          "[data-work-filters]",
          "[data-work-carousel]",
          "[data-work-controls]",
        ];

        const sectionTop = section.getBoundingClientRect().top;
        const alreadyPastThreshold = sectionTop < window.innerHeight * 0.88;

        if (reduceMotion || hasEnteredRef.current || alreadyPastThreshold) {
          hasEnteredRef.current = true;
          gsap.set(targets, { clearProps: "transform,opacity,visibility" });
        } else {
          const entranceTl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: section,
              start: "top 86%",
              once: true,
              refreshPriority: 1,
              onEnter: () => {
                hasEnteredRef.current = true;
                if (section.getBoundingClientRect().top < -window.innerHeight * 0.15) {
                  entranceTl.progress(1);
                }
              },
            },
            onComplete: () => {
              hasEnteredRef.current = true;
              gsap.set(targets, { clearProps: "transform,opacity,visibility" });
            },
          });

          entranceTl
            .from("[data-work-header]", {
              y: 26,
              autoAlpha: 0,
              duration: 0.68,
            })
            .from(
              "[data-work-filters]",
              {
                y: 16,
                autoAlpha: 0,
                duration: 0.52,
              },
              "<0.12"
            )
            .from(
              "[data-work-carousel]",
              {
                y: 30,
                autoAlpha: 0,
                duration: 0.64,
              },
              "<0.1"
            )
            .from(
              "[data-work-controls]",
              {
                y: 16,
                autoAlpha: 0,
                duration: 0.48,
              },
              "<0.14"
            );
        }

        if (isDesktop && !reduceMotion) {
          gsap.fromTo(
            "[data-work-carousel-stage]",
            { x: 72 },
            {
              x: 0,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-work-carousel-trigger]",
                start: "top 96%",
                end: "top 68%",
                scrub: 0.75,
                refreshPriority: 1,
              },
            }
          );
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  // Recalculate ScrollTrigger positions after filter or expand layout changes
  useEffect(() => {
    if (!didMountRefreshRef.current) {
      didMountRefreshRef.current = true;
      return;
    }
    scheduleScrollTriggerRefresh(100);
  }, [activeCategory, expanded, itemsPerPage]);

  const filteredProjects = filterProjects(PROJECTS, activeCategory);
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / itemsPerPage)
  );
  const safePage = Math.min(activePage, totalPages - 1);

  const handleCategoryChange = (category: ProjectCategoryId) => {
    setAnimateMount(true);
    setActiveCategory(category);
    setActivePage(0);
  };

  const handlePageChange = useCallback(
    (page: number) => {
      setActivePage(Math.max(0, Math.min(totalPages - 1, page)));
    },
    [totalPages]
  );

  const handlePrev = () => {
    setActivePage((current) =>
      Math.max(0, Math.min(current, totalPages - 1) - 1)
    );
  };

  const handleNext = () => {
    setActivePage((current) =>
      Math.min(totalPages - 1, Math.min(current, totalPages - 1) + 1)
    );
  };

  const handleToggleExplore = () => {
    setAnimateMount(true);
    if (!expanded) {
      setActiveCategory("all");
      setActivePage(0);
      setExpanded(true);
    } else {
      setActivePage(0);
      setExpanded(false);
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="relative flex w-full flex-col bg-transparent pb-24 pt-20 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <WorkGlassOrbs />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-8 xl:px-10">
        <div data-work-header="">
          <WorkHeader />
        </div>
        <div data-work-filters="">
          <WorkFilters value={activeCategory} onChange={handleCategoryChange} />
        </div>
        <div data-work-carousel-trigger="">
          <div data-work-carousel="">
            <div data-work-carousel-stage="">
              <WorkCarousel
                key={activeCategory}
                projects={filteredProjects}
                activePage={safePage}
                itemsPerPage={itemsPerPage}
                expanded={expanded}
                animateMount={animateMount}
                onPageChange={handlePageChange}
                onPrev={handlePrev}
                onNext={handleNext}
                onSelectProject={setSelectedProject}
              />
            </div>
          </div>
        </div>
        <div data-work-controls="">
          <WorkControls
            currentPage={safePage + 1}
            totalPages={totalPages}
            totalProjects={filteredProjects.length}
            expanded={expanded}
            canGoPrev={safePage > 0}
            canGoNext={safePage < totalPages - 1}
            onPrev={handlePrev}
            onNext={handleNext}
            onToggleExplore={handleToggleExplore}
          />
        </div>
      </div>

      <WorkDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
