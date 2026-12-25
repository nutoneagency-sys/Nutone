import type { SVGProps } from "react";

export interface YoutubeIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function YoutubeIcon({ size = 16, ...rest }: YoutubeIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <path d="M21.582 7.186a2.507 2.507 0 0 0-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418a2.507 2.507 0 0 0-1.768 1.768C2 8.746 2 12 2 12s0 3.254.418 4.814a2.507 2.507 0 0 0 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.507 2.507 0 0 0 1.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814ZM10 15.05V8.95L15.2 12 10 15.05Z" />
    </svg>
  );
}
