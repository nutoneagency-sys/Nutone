import {
  Layers,
  MonitorSmartphone,
  PackageCheck,
  Palette,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import type { IncludedIconName } from "@/lib/pricing";

export interface WhatsIncludedIconProps {
  name: IncludedIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function WhatsIncludedIcon({
  name,
  size = 20,
  strokeWidth = 1.8,
  className,
}: WhatsIncludedIconProps) {
  switch (name) {
    case "palette":
      return <Palette size={size} strokeWidth={strokeWidth} aria-hidden="true" className={className} />;
    case "devices":
      return <MonitorSmartphone size={size} strokeWidth={strokeWidth} aria-hidden="true" className={className} />;
    case "layers":
      return <Layers size={size} strokeWidth={strokeWidth} aria-hidden="true" className={className} />;
    case "shield":
      return <ShieldCheck size={size} strokeWidth={strokeWidth} aria-hidden="true" className={className} />;
    case "revisions":
      return <RefreshCw size={size} strokeWidth={strokeWidth} aria-hidden="true" className={className} />;
    case "handover":
      return <PackageCheck size={size} strokeWidth={strokeWidth} aria-hidden="true" className={className} />;
  }
}
