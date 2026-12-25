import Image from "next/image";
import { cn } from "@/lib/cn";

export interface BrandMarkProps {
  size?: number;
  className?: string;
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
}

export function NutoneMark({
  size = 40,
  className,
  preload,
  fetchPriority,
}: BrandMarkProps) {
  const height = Math.round(size * (475 / 956));
  return (
    <Image
      src="/brand/nutone-mark.png"
      alt="NUTONE wave symbol"
      width={size}
      height={height}
      preload={preload}
      fetchPriority={fetchPriority}
      className={cn("h-auto shrink-0 select-none object-contain", className)}
    />
  );
}
