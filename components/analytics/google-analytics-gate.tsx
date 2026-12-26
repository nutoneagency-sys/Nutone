"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import {
  clearGaCookies,
  ensureGtagConsentDefault,
  getServerAnalyticsConsentSnapshot,
  hasConsentDefaultInitialized,
  readAnalyticsConsent,
  setGaDisabledFlag,
  subscribeAnalyticsConsent,
  updateGtagAnalyticsConsent,
  writeAnalyticsConsent,
} from "@/lib/analytics";
import { AnalyticsConsentBanner } from "./analytics-consent-banner";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface GoogleAnalyticsGateProps {
  gaId: string | null;
}

export function GoogleAnalyticsGate({ gaId }: GoogleAnalyticsGateProps) {
  const pathname = usePathname();
  const isDisabledRoute = pathname?.startsWith("/design-system") ?? false;
  const consent = useSyncExternalStore(
    subscribeAnalyticsConsent,
    readAnalyticsConsent,
    getServerAnalyticsConsentSnapshot,
  );

  useIsomorphicLayoutEffect(() => {
    if (!gaId) return;

    if (consent === "granted" && !isDisabledRoute) {
      setGaDisabledFlag(gaId, false);
      if (!hasConsentDefaultInitialized()) {
        ensureGtagConsentDefault();
      } else {
        updateGtagAnalyticsConsent(true);
      }
      return;
    }

    if (consent === "denied") {
      setGaDisabledFlag(gaId, true);
      updateGtagAnalyticsConsent(false);
      clearGaCookies();
    }
  }, [consent, gaId, isDisabledRoute]);

  if (!gaId || isDisabledRoute || consent === "loading") {
    return null;
  }

  return (
    <>
      {consent === "granted" && <GoogleAnalytics gaId={gaId} />}
      {consent === "unset" && (
        <AnalyticsConsentBanner
          onAccept={() => writeAnalyticsConsent("granted")}
          onDecline={() => writeAnalyticsConsent("denied")}
        />
      )}
    </>
  );
}
