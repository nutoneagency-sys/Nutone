import Image from "next/image";
import { cn } from "@/lib/cn";

export interface MediaCardProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function MediaCard({ src, alt, caption, className }: MediaCardProps) {
  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-lg)] border border-white/90 bg-white shadow-[var(--shadow-subtle)]",
        className
      )}
    >
      <div className="relative aspect-[1.2/1] w-full overflow-hidden">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 50vw, 220px"
          className="object-cover transition-transform duration-500 ease-[var(--ease-frequency)] group-hover:scale-[1.05]"
        />
      </div>
      {caption && (
        <figcaption className="px-3 py-2 text-[11.5px] font-medium text-ink-secondary">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
