import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";

export type AlertVariant = "info" | "success" | "warning" | "error";

export function AlertIcon({ variant }: { variant: AlertVariant }) {
  switch (variant) {
    case "info":
      return <Info size={18} strokeWidth={2} aria-hidden="true" />;
    case "success":
      return <CircleCheck size={18} strokeWidth={2} aria-hidden="true" />;
    case "warning":
      return <TriangleAlert size={18} strokeWidth={2} aria-hidden="true" />;
    case "error":
      return <CircleX size={18} strokeWidth={2} aria-hidden="true" />;
  }
}
