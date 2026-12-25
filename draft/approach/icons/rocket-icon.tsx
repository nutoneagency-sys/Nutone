import type { SVGProps } from "react";

export interface RocketIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function RocketIcon({
  size = 24,
  strokeWidth = 1.85,
  ...rest
}: RocketIconProps) {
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
      <path d="M5.5 14.5c2.2-5 6.8-9.3 13.5-9.5-.2 6.7-4.5 11.3-9.5 13.5l-4-4Z" />
      <path d="M9.8 10.2a2.2 2.2 0 1 0 3.1 3.1 2.2 2.2 0 0 0-3.1-3.1Z" />
      <path d="M8.5 11.5H5.2l-1.7 2.8 3.2.8" />
      <path d="M12.5 15.5v3.3l-2.8 1.7-.8-3.2" />
      <path d="m4.5 19.5 1.8-1.8" />
    </svg>
  );
}
