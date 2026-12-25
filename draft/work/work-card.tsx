"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Badge, Card, IconButton, StatusDot } from "@/components/ui";
import type { ProjectItem } from "@/lib/projects";

export interface WorkCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function WorkCard({ project, onSelect }: WorkCardProps) {
  return (
    <div data-work-card="" className="h-full">
      <Card
        interactive
        className="group flex h-full flex-col !rounded-[22px] !border-[rgba(206,220,250,0.82)] !bg-white/75 shadow-[0_14px_34px_-16px_rgba(36,68,162,0.14),0_2px_8px_rgba(11,15,26,0.03),inset_0_1px_0_rgba(255,255,255,0.98)] backdrop-blur-[var(--blur-glass-md)] hover:!border-[rgba(190,208,248,0.95)] hover:shadow-[0_18px_40px_-14px_rgba(36,68,162,0.20),0_4px_12px_rgba(11,15,26,0.04),inset_0_1px_0_rgba(255,255,255,1)]"
      >
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-[rgba(206,220,250,0.55)] bg-[var(--color-canvas-subtle)]">
          <div data-work-card-media="" className="relative h-full w-full">
            <Image
              src={project.imageSrc}
              alt={project.imageAlt}
              fill
              draggable={false}
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 42px), 440px"
              className="object-cover transition-transform duration-500 ease-[var(--ease-frequency)] group-hover:scale-[1.035]"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between bg-[linear-gradient(180deg,rgba(248,250,255,0.88)_0%,rgba(255,255,255,0.80)_100%)] p-5 sm:p-6">
          <div>
            <Badge
              variant="lavender"
              size="sm"
              className="inline-flex items-center gap-2 !border-[rgba(206,220,250,0.75)] !bg-[#EEF3FE]/95 px-3 py-1 text-[12px] font-medium text-navy"
            >
              <StatusDot tone="active" />
              <span>{project.categoryLabel}</span>
            </Badge>
          </div>

          <div className="mt-4 flex items-end justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-display text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] text-navy sm:text-[20px]">
                {project.title}
              </h3>
              <p className="mt-1.5 text-[14px] font-medium leading-[1.5] text-ink-secondary line-clamp-2">
                {project.description}
              </p>
            </div>

            <IconButton
              variant="outline"
              size="md"
              onClick={() => onSelect(project)}
              aria-label={`View ${project.title} details`}
              className="h-10 w-10 shrink-0 !border-[rgba(11,15,26,0.16)] !bg-white/65 text-navy group-hover:!border-signal-blue group-hover:!bg-signal-blue group-hover:text-white group-hover:shadow-[var(--glow-signal-sm)]"
            >
              <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      </Card>
    </div>
  );
}
