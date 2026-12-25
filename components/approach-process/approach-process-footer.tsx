"use client";

import { ArrowDown } from "lucide-react";
import { IconButton } from "@/components/ui";
import { scrollToElement } from "@/lib/scroll";

export function ApproachProcessFooter() {
  return (
    <div className="relative z-10 mt-16 flex flex-wrap items-center justify-center gap-4 sm:mt-20 sm:gap-5 lg:mt-16">
      <span
        aria-hidden="true"
        className="hidden h-px w-12 bg-signal-blue/35 sm:block sm:w-16"
      />
      <p className="font-display text-[14.5px] font-semibold tracking-[-0.01em] text-navy sm:text-[15.5px]">
        Ready to move your idea forward?
      </p>
      <IconButton
        variant="outline"
        size="md"
        onClick={() => scrollToElement("why-us")}
        aria-label="Continue to Why NUTONE section"
        className="h-10 w-10 !border-navy/45 !bg-white/65 text-navy hover:!border-signal-blue hover:!bg-white hover:text-signal-blue"
      >
        <ArrowDown size={17} strokeWidth={1.85} aria-hidden="true" />
      </IconButton>
      <span
        aria-hidden="true"
        className="hidden h-px w-12 bg-signal-blue/35 sm:block sm:w-16"
      />
    </div>
  );
}
