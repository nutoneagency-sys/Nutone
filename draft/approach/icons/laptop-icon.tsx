import type { SVGProps } from "react";

export interface LaptopIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function LaptopIcon({
  size = 24,
  strokeWidth = 1.85,
  ...rest
}: LaptopIconProps) {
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
      <rect x="4.5" y="5.5" width="15" height="10" rx="1.75" />
      <path d="M2.5 18.5h19" />
    </svg>
  );
}
