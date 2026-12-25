import type { SVGProps } from "react";
import type { ApproachIconName } from "@/lib/approach";
import { CheckMarkIcon } from "./check-mark-icon";
import { CodeBracketsIcon } from "./code-brackets-icon";
import { DiscoveryMagnifierIcon } from "./discovery-magnifier-icon";
import { LaptopIcon } from "./laptop-icon";
import { RocketIcon } from "./rocket-icon";

export interface ApproachIconProps extends SVGProps<SVGSVGElement> {
  name: ApproachIconName;
  size?: number;
}

export function ApproachIcon({ name, ...rest }: ApproachIconProps) {
  switch (name) {
    case "discovery":
      return <DiscoveryMagnifierIcon {...rest} />;
    case "strategy":
      return <CodeBracketsIcon {...rest} />;
    case "development":
      return <LaptopIcon {...rest} />;
    case "testing":
      return <CheckMarkIcon {...rest} />;
    case "delivery":
      return <RocketIcon {...rest} />;
  }
}
