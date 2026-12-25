import type { SVGProps } from "react";

export interface PenNibIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function PenNibIcon({
  size = 24,
  strokeWidth = 1.85,
  ...rest
}: PenNibIconProps) {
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
      <path d="M12 2.9c2.6 3.55 5.1 6.75 5.85 9.35.22.78-.02 1.6-.6 2.16L15.3 16.5H8.7l-1.95-2.09a2.1 2.1 0 0 1-.6-2.16C6.9 9.65 9.4 6.45 12 2.9Z" />
      <path d="M12 3.15v7.15" />
      <circle cx="12" cy="12" r="1.65" />
      <rect x="8.15" y="16.5" width="7.7" height="3.6" rx="1.2" />
    </svg>
  );
}
