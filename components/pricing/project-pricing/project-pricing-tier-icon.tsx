import {
  Building2,
  Database,
  LayoutTemplate,
  ShoppingBag,
} from "lucide-react";
import type { PricingWaveVariant } from "@/lib/pricing";

export interface ProjectPricingTierIconProps {
  variant: PricingWaveVariant;
  size?: number;
  strokeWidth?: number;
}

export function ProjectPricingTierIcon({
  variant,
  size = 24,
  strokeWidth = 1.85,
}: ProjectPricingTierIconProps) {
  switch (variant) {
    case "one":
      return <LayoutTemplate size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "two":
      return <Building2 size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "three":
      return <Database size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "four":
      return <ShoppingBag size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}
