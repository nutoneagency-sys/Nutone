import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ProjectItem } from "@/lib/projects";

export interface ServicesDetailRelatedProjectsProps {
  projects: ProjectItem[];
}

/**
 * Renders related real portfolio projects only when actual client projects exist.
 * Returns null when empty so open-slot placeholders are never mislabeled as work.
 */
export function ServicesDetailRelatedProjects({
  projects,
}: ServicesDetailRelatedProjectsProps) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <div className="mt-5 border-t border-navy/8 pt-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
        Related Projects
      </p>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {projects.map((project) => (
          <li key={project.id}>
            <Link
              href="/#work-showcase"
              className="nt-focus-ring inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-navy/12 bg-white/75 px-3 py-1 text-[12.5px] font-semibold text-navy transition-colors duration-[var(--duration-fast)] hover:border-signal-blue/40 hover:text-signal-blue"
            >
              <span>{project.title}</span>
              <ArrowUpRight size={13} strokeWidth={1.9} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
