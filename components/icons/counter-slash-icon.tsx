import type { SVGProps } from "react";

export interface CounterSlashIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function CounterSlashIcon({
  size = 18,
  strokeWidth = 1.65,
  ...rest
}: CounterSlashIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M5.5 16.5H13" />
      <path d="M12.5 16.5L15 5" />
    </svg>
  );
}
