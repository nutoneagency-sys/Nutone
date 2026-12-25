import type { SVGProps } from "react";

export interface LinkedinIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function LinkedinIcon({ size = 16, ...rest }: LinkedinIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <circle cx="6.2" cy="6.6" r="1.8" />
      <rect x="4.6" y="9.8" width="3.2" height="9.7" rx="0.6" />
      <path d="M10.4 9.8h3.1v1.45h.05c.44-.83 1.54-1.7 3.16-1.7 3.38 0 4 2.13 4 4.9v5.05h-3.2v-4.47c0-1.07-.02-2.44-1.52-2.44-1.53 0-1.76 1.17-1.76 2.36v4.55h-3.2V9.8h-.53Z" />
    </svg>
  );
}
