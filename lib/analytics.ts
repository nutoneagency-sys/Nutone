const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;

export const ANALYTICS_CONSENT_STORAGE_KEY = "nutone_analytics_consent";
const ANALYTICS_CONSENT_CHANGE_EVENT = "nutone:analytics-consent-change";

export type AnalyticsConsentStatus = "granted" | "denied";
export type AnalyticsConsentChoice = AnalyticsConsentStatus | "unset";
export type AnalyticsConsentSnapshot = AnalyticsConsentChoice | "loading";

type GtagCommand = (...args: unknown[]) => void;

interface ConsentState {
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
  analytics_storage: "granted" | "denied";
}

declare global {
  interface Window {
    gtag?: GtagCommand;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

let memoryConsent: AnalyticsConsentChoice | null = null;
let hasInitializedConsentDefault = false;

export function resolveGaMeasurementId(
  raw: string | undefined,
): string | null {
  const value = raw?.trim();
  if (!value || !GA_MEASUREMENT_ID_PATTERN.test(value)) return null;
  return value;
}

export const GA_MEASUREMENT_ID = resolveGaMeasurementId(
  process.env.NEXT_PUBLIC_GA_ID,
);

function buildConsentState(analyticsGranted: boolean): ConsentState {
  return {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: analyticsGranted ? "granted" : "denied",
  };
}

function parseConsentStatus(value: string | null): AnalyticsConsentChoice {
  if (value === "granted" || value === "denied") return value;
  return "unset";
}

export function readAnalyticsConsent(): AnalyticsConsentChoice {
  if (typeof window === "undefined") return "unset";

  try {
    return parseConsentStatus(
      window.localStorage.getItem(ANALYTICS_CONSENT_STORAGE_KEY),
    );
  } catch {
    return memoryConsent ?? "unset";
  }
}

export function writeAnalyticsConsent(status: AnalyticsConsentStatus): void {
  memoryConsent = status;
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_STORAGE_KEY, status);
  } catch {
    // Keep the in-memory preference for the active tab if storage is blocked.
  }

  window.dispatchEvent(new Event(ANALYTICS_CONSENT_CHANGE_EVENT));
}

export function subscribeAnalyticsConsent(
  onStoreChange: () => void,
): () => void {
  if (typeof window === "undefined") return () => {};

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === ANALYTICS_CONSENT_STORAGE_KEY) {
      memoryConsent = null;
      onStoreChange();
    }
  };

  window.addEventListener(ANALYTICS_CONSENT_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(ANALYTICS_CONSENT_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

export function getServerAnalyticsConsentSnapshot(): AnalyticsConsentSnapshot {
  return "loading";
}

function ensureWindowGtag(): GtagCommand {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    const dataLayer = window.dataLayer;
    window.gtag = function gtag() {
      // gtag.js expects the native Arguments object in dataLayer, not an Array.
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments);
    } as GtagCommand;
  }
  return window.gtag;
}

export function hasConsentDefaultInitialized(): boolean {
  return hasInitializedConsentDefault;
}

export function ensureGtagConsentDefault(): void {
  if (typeof window === "undefined" || hasInitializedConsentDefault) return;

  const gtag = ensureWindowGtag();
  gtag("consent", "default", buildConsentState(true));
  hasInitializedConsentDefault = true;
}

export function updateGtagAnalyticsConsent(granted: boolean): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("consent", "update", buildConsentState(granted));
}

export function setGaDisabledFlag(gaId: string, disabled: boolean): void {
  if (typeof window === "undefined") return;
  window[`ga-disable-${gaId}`] = disabled;
}

function getCookieDomainCandidates(hostname: string): string[] {
  const candidates = new Set<string>([""]);
  if (!hostname || hostname === "localhost" || /^\d+\.\d+\.\d+\.\d+$/.test(hostname)) {
    return Array.from(candidates);
  }

  const parts = hostname.split(".");
  for (let i = 0; i < parts.length - 1; i += 1) {
    const domain = parts.slice(i).join(".");
    candidates.add(domain);
    candidates.add(`.${domain}`);
  }
  return Array.from(candidates);
}

export function clearGaCookies(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  const cookieNames = document.cookie
    .split(";")
    .map((entry) => entry.trim().split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));

  if (cookieNames.length === 0) return;

  const domains = getCookieDomainCandidates(window.location.hostname);
  const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";

  for (const name of cookieNames) {
    for (const domain of domains) {
      const domainAttr = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax${domainAttr}${secureFlag}`;
    }
  }
}
