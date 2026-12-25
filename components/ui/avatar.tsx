import Image from "next/image";
import { cn } from "@/lib/cn";
import { NutoneMark } from "./nutone-mark";

export interface AvatarProps {
  variant?: "image" | "monogram" | "brand" | "count";
  src?: string;
  alt?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const AVATAR_SIZE = {
  sm: "h-9 w-9 text-[13px]",
  md: "h-12 w-12 text-[17px]",
  lg: "h-[54px] w-[54px] text-[18px]",
};

export function Avatar({
  variant = "monogram",
  src,
  alt = "Avatar",
  label = "A",
  size = "lg",
  className,
}: AvatarProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/90 font-display font-medium select-none shadow-[var(--shadow-subtle)]",
        AVATAR_SIZE[size],
        variant === "monogram" && "bg-navy text-white border-navy",
        variant === "count" && "bg-[#E9EFFB] text-navy text-[15px] font-semibold",
        variant === "brand" && "bg-[#DDE8FD] p-1.5",
        variant === "image" && "bg-navy",
        className
      )}
    >
      {variant === "image" && src ? (
        <Image src={src} alt={alt} fill sizes="64px" className="object-cover" />
      ) : variant === "brand" ? (
        <NutoneMark size={44} />
      ) : (
        <span>{label}</span>
      )}
    </span>
  );
}
