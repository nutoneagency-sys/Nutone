import { Award, Gem, Lightbulb, ShieldCheck, Users } from "lucide-react";
import type { WhyUsIconName } from "@/lib/why-us";

export interface WhyUsIconProps {
  name: WhyUsIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function WhyUsIcon({
  name,
  size = 24,
  strokeWidth = 1.85,
  className,
}: WhyUsIconProps) {
  switch (name) {
    case "excellence":
      return (
        <Award
          size={size}
          strokeWidth={strokeWidth}
          className={className}
          aria-hidden="true"
        />
      );
    case "innovation":
      return (
        <Lightbulb
          size={size}
          strokeWidth={strokeWidth}
          className={className}
          aria-hidden="true"
        />
      );
    case "quality":
      return (
        <Gem
          size={size}
          strokeWidth={strokeWidth}
          className={className}
          aria-hidden="true"
        />
      );
    case "human":
      return (
        <Users
          size={size}
          strokeWidth={strokeWidth}
          className={className}
          aria-hidden="true"
        />
      );
    case "transparency":
      return (
        <ShieldCheck
          size={size}
          strokeWidth={strokeWidth}
          className={className}
          aria-hidden="true"
        />
      );
  }
}
