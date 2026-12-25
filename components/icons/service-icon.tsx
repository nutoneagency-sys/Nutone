import type { SVGProps } from "react";
import type { ServiceIconName } from "@/lib/services";
import { AppGridIcon } from "./app-grid-icon";
import { CodeBracketsIcon } from "./code-brackets-icon";
import { PenNibIcon } from "./pen-nib-icon";
import { ServerStackIcon } from "./server-stack-icon";

export interface ServiceIconProps extends SVGProps<SVGSVGElement> {
  name: ServiceIconName;
  size?: number;
}

export function ServiceIcon({ name, ...rest }: ServiceIconProps) {
  switch (name) {
    case "code":
      return <CodeBracketsIcon {...rest} />;
    case "apps":
      return <AppGridIcon {...rest} />;
    case "design":
      return <PenNibIcon {...rest} />;
    case "backend":
      return <ServerStackIcon {...rest} />;
  }
}
