"use client";

import { Button, GlassPanel } from "@/components/ui";

export interface AnalyticsConsentBannerProps {
  onAccept: () => void;
  onDecline: () => void;
}

export function AnalyticsConsentBanner({
  onAccept,
  onDecline,
}: AnalyticsConsentBannerProps) {
  return (
    <aside
      aria-label="Analytics privacy preferences"
      className="fixed inset-x-4 bottom-4 z-40 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-full sm:max-w-[400px]"
    >
      <GlassPanel
        as="div"
        elevation="panel"
        padding="sm"
        className="rounded-[var(--radius-xl)]"
      >
        <p className="font-display text-[13.5px] font-semibold tracking-[-0.015em] text-navy">
          Analytics Preferences
        </p>
        <p className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-secondary">
          We use optional Google Analytics 4 to understand page visits without
          advertising or form contents. Change your choice anytime under Cookies
          Settings.
        </p>
        <div className="mt-3.5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={onDecline}
            className="w-full sm:w-auto"
          >
            Decline
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={onAccept}
            className="w-full sm:w-auto"
          >
            Accept
          </Button>
        </div>
      </GlassPanel>
    </aside>
  );
}
