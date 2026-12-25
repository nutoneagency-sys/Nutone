import type { SVGProps } from "react";

export interface DiscoveryMagnifierIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function DiscoveryMagnifierIcon({
  size = 24,
  strokeWidth = 1.85,
  ...rest
}: DiscoveryMagnifierIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <circle cx="10.75" cy="10.75" r="6" />
      <path d="m15.2 15.2 4.3 4.3" />
    </svg>
  );
}
