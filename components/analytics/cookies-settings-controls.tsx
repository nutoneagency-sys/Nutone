"use client";

import { useSyncExternalStore } from "react";
import { Alert, Badge, Button } from "@/components/ui";
import {
  GA_MEASUREMENT_ID,
  getServerAnalyticsConsentSnapshot,
  readAnalyticsConsent,
  subscribeAnalyticsConsent,
  writeAnalyticsConsent,
} from "@/lib/analytics";

export interface CookiesSettingsControlsProps {
  onClose: () => void;
}

export function CookiesSettingsControls({
  onClose,
}: CookiesSettingsControlsProps) {
  const consent = useSyncExternalStore(
    subscribeAnalyticsConsent,
    readAnalyticsConsent,
    getServerAnalyticsConsentSnapshot,
  );

  if (!GA_MEASUREMENT_ID) {
    return (
      <div className="space-y-4 text-left">
        <div className="flex justify-center">
          <Badge variant="soft" size="sm">
            Not Configured
          </Badge>
        </div>

        <Alert variant="info">
          Google Analytics 4 is not configured in this environment, so no
          analytics scripts or cookies are active.
        </Alert>

        <div className="flex justify-center">
          <Button
            variant="outline"
            size="md"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Close
          </Button>
        </div>
      </div>
    );
  }

  const badgeLabel =
    consent === "granted"
      ? "Analytics Enabled"
      : consent === "denied"
        ? "Analytics Declined"
        : "Choice Pending";

  const statusMessage =
    consent === "granted"
      ? "Optional GA4 page-view analytics is currently enabled. Advertising storage, personalization, and form contents are never sent."
      : consent === "denied"
        ? "Optional GA4 analytics is disabled. No analytics cookies are used."
        : "Choose whether to allow optional GA4 page-view analytics. No analytics script loads until you accept.";

  return (
    <div className="space-y-4 text-left">
      <div className="flex justify-center">
        <Badge variant="soft" size="sm">
          {badgeLabel}
        </Badge>
      </div>

      <Alert variant="info">{statusMessage}</Alert>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
        <Button
          variant={consent === "granted" ? "outline" : "primary"}
          size="md"
          disabled={consent === "granted"}
          onClick={() => writeAnalyticsConsent("granted")}
          className="w-full sm:w-auto"
        >
          {consent === "granted" ? "Analytics Allowed" : "Allow Analytics"}
        </Button>

        <Button
          variant="outline"
          size="md"
          disabled={consent === "denied"}
          onClick={() => writeAnalyticsConsent("denied")}
          className="w-full sm:w-auto"
        >
          {consent === "denied" ? "Analytics Declined" : "Decline Analytics"}
        </Button>
      </div>

      <div className="flex justify-center">
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="text-ink-secondary hover:text-navy"
        >
          Close
        </Button>
      </div>
    </div>
  );
}
