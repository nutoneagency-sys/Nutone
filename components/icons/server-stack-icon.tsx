import type { SVGProps } from "react";

export interface ServerStackIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function ServerStackIcon({
  size = 24,
  strokeWidth = 1.9,
  ...rest
}: ServerStackIconProps) {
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
      <rect x="3.5" y="4.5" width="17" height="6" rx="1.8" />
      <rect x="3.5" y="13.5" width="17" height="6" rx="1.8" />
      <rect
        x="6.65"
        y="6.65"
        width="1.7"
        height="1.7"
        rx="0.45"
        fill="currentColor"
        stroke="none"
      />
      <rect
        x="6.65"
        y="15.65"
        width="1.7"
        height="1.7"
        rx="0.45"
        fill="currentColor"
        stroke="none"
      />
      <path d="M10.75 7.5h6.1" />
      <path d="M10.75 16.5h6.1" />
    </svg>
  );
}
