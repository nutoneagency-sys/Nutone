"use client";

import { Play } from "lucide-react";
import { cn } from "@/lib/cn";
import { IconButton, type IconButtonProps } from "./icon-button";

export function PlayButton({
  className,
  ...rest
}: Omit<IconButtonProps, "variant" | "children">) {
  return (
    <IconButton
      variant="surface"
      className={cn("text-navy pl-0.5", className)}
      {...rest}
    >
      <Play size={14} fill="currentColor" strokeWidth={1.75} aria-hidden="true" />
    </IconButton>
  );
}
