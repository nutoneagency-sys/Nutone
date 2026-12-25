import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { Badge } from "./badge";
import { Card } from "./card";
import { IconButton } from "./icon-button";

export interface ProjectCardProps {
  title: string;
  description: string;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
  onAction?: () => void;
  actionLabel?: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  badge = "Featured",
  imageSrc = "/design-system/wave-dark.jpg",
  imageAlt = "Abstract blue wave graphic",
  onAction,
  actionLabel,
  className,
}: ProjectCardProps) {
  return (
    <Card interactive className={cn("group flex flex-col", className)}>
      <div className="relative h-[146px] w-full overflow-hidden bg-navy">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 340px"
          className="object-cover transition-transform duration-500 ease-[var(--ease-frequency)] group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-navy/10"
        />
        {badge && (
          <div className="absolute right-3 top-3">
            <Badge variant="overlay" size="sm">
              {badge}
            </Badge>
          </div>
        )}
      </div>

      <div className="flex items-end justify-between gap-3 p-4">
        <div className="min-w-0">
          <h3 className="font-display text-[15.5px] font-semibold tracking-[-0.015em] text-navy truncate">
            {title}
          </h3>
          <p className="mt-1 text-[12.5px] leading-[1.45] text-ink-secondary line-clamp-2">
            {description}
          </p>
        </div>
        <IconButton
          variant="tinted"
          size="md"
          onClick={onAction}
          aria-label={actionLabel ?? `Open ${title}`}
          className="shrink-0 group-hover:bg-signal-blue group-hover:text-white group-hover:shadow-[var(--glow-signal-sm)]"
        >
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </IconButton>
      </div>
    </Card>
  );
}
