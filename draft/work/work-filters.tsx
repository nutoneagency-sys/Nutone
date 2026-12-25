"use client";

import { SegmentedControl } from "@/components/ui";
import { PROJECT_CATEGORIES, type ProjectCategoryId } from "@/lib/projects";

export interface WorkFiltersProps {
  value: ProjectCategoryId;
  onChange: (category: ProjectCategoryId) => void;
}

export function WorkFilters({ value, onChange }: WorkFiltersProps) {
  return (
    <div className="mt-9 flex justify-center sm:mt-10 lg:mt-11">
      <SegmentedControl
        aria-label="Filter projects by category"
        options={PROJECT_CATEGORIES}
        value={value}
        onChange={onChange}
        showDividers
        className="max-w-full flex-wrap justify-center gap-y-1 !rounded-[22px] border-[rgba(206,220,250,0.85)] bg-white/75 p-1.5 md:flex-nowrap md:gap-y-0 md:!rounded-[var(--radius-pill)]"
      />
    </div>
  );
}
