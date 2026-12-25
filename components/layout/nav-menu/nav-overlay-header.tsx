import { X } from "lucide-react";
import { IconButton, NutoneLogo } from "@/components/ui";
import { FOOTER_TAGLINE } from "@/lib/footer";

export interface NavOverlayHeaderProps {
  onClose: () => void;
}

export function NavOverlayHeader({ onClose }: NavOverlayHeaderProps) {
  return (
    <div className="flex min-h-11 w-full items-center justify-between gap-4">
      <div className="inline-flex min-w-0 origin-left scale-[0.72] items-center gap-5 sm:scale-[0.78] lg:scale-[0.76]">
        <NutoneLogo size="md" className="shrink-0" />
        <span
          aria-hidden="true"
          className="hidden h-9 w-px shrink-0 bg-navy/30 md:block lg:h-10"
        />
        <span className="hidden whitespace-nowrap font-sans text-[13.5px] font-medium uppercase tracking-[0.2em] text-navy/85 md:block">
          {FOOTER_TAGLINE}
        </span>
      </div>

      <IconButton
        data-nav-close=""
        variant="outline"
        size="lg"
        shape="circle"
        onClick={onClose}
        aria-label="Close navigation menu"
        className="shrink-0 border-[var(--color-border-blue)]/80 bg-white/55 text-navy shadow-[var(--shadow-subtle)] hover:border-signal-blue/60 hover:bg-white hover:text-signal-blue sm:-my-1 sm:-mr-1 sm:h-[52px] sm:w-[52px]"
      >
        <X size={22} strokeWidth={1.6} aria-hidden="true" />
      </IconButton>
    </div>
  );
}
