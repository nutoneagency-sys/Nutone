import {
  Code2,
  Database,
  LayoutTemplate,
  PlugZap,
  Server,
  ShieldCheck,
  Smartphone,
  Wrench,
} from "lucide-react";
import type { CapabilityIconName } from "@/lib/services-page";

export interface ServicesCapabilityIconProps {
  name: CapabilityIconName;
  className?: string;
}

export function ServicesCapabilityIcon({
  name,
  className,
}: ServicesCapabilityIconProps) {
  const iconProps = {
    size: 18,
    strokeWidth: 1.75,
    "aria-hidden": true as const,
    className,
  };

  switch (name) {
    case "design":
      return <LayoutTemplate {...iconProps} />;
    case "frontend":
      return <Code2 {...iconProps} />;
    case "backend":
      return <Server {...iconProps} />;
    case "database":
      return <Database {...iconProps} />;
    case "auth":
      return <ShieldCheck {...iconProps} />;
    case "integrations":
      return <PlugZap {...iconProps} />;
    case "responsive":
      return <Smartphone {...iconProps} />;
    case "testing":
      return <Wrench {...iconProps} />;
  }
}
