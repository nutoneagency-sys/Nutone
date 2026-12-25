import type { SVGProps } from "react";

export interface CheckMarkIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function CheckMarkIcon({
  size = 24,
  strokeWidth = 2,
  ...rest
}: CheckMarkIconProps) {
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
      <path d="m5.5 12.75 4.25 4.25 8.75-9.5" />
    </svg>
  );
}
