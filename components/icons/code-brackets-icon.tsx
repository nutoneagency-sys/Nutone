import type { SVGProps } from "react";

export interface CustomIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function CodeBracketsIcon({
  size = 24,
  strokeWidth = 1.9,
  ...rest
}: CustomIconProps) {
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
      <path d="M8.5 8 4.25 12 8.5 16" />
      <path d="M15.5 8 19.75 12 15.5 16" />
      <path d="M13.5 5.25 10.5 18.75" />
    </svg>
  );
}
