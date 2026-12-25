import type { ApproachIconName } from "@/lib/approach";
import { ApproachVisualDelivery } from "./approach-visual-delivery";
import { ApproachVisualDevelopment } from "./approach-visual-development";
import { ApproachVisualDiscovery } from "./approach-visual-discovery";
import { ApproachVisualStrategy } from "./approach-visual-strategy";
import { ApproachVisualTesting } from "./approach-visual-testing";

export interface ApproachStageVisualProps {
  variant: ApproachIconName;
}

export function ApproachStageVisual({ variant }: ApproachStageVisualProps) {
  switch (variant) {
    case "discovery":
      return <ApproachVisualDiscovery />;
    case "strategy":
      return <ApproachVisualStrategy />;
    case "development":
      return <ApproachVisualDevelopment />;
    case "testing":
      return <ApproachVisualTesting />;
    case "delivery":
      return <ApproachVisualDelivery />;
  }
}
