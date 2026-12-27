import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { GoogleAnalyticsGate } from "@/components/analytics/google-analytics-gate";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { LandingCanvasBackdrop } from "@/components/home/landing-canvas-backdrop";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import {
  BASE_OPEN_GRAPH,
  BASE_TWITTER,
  IS_NON_PROD_DEPLOY,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F2F5FC",
  colorScheme: "light",
};

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "technology",
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  robots: IS_NON_PROD_DEPLOY
    ? {
        index: false,
        follow: false,
        nocache: true,
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
  openGraph: BASE_OPEN_GRAPH,
  twitter: BASE_TWITTER,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${plusJakartaSans.variable} min-h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col font-sans text-ink bg-canvas">
        <a
          href="#main-content"
          className="nt-focus-ring sr-only fixed left-4 top-4 z-[100] rounded-[var(--radius-pill)] bg-navy px-5 py-2.5 text-[14px] font-medium text-white shadow-[var(--shadow-modal)] focus:not-sr-only"
        >
          Skip to main content
        </a>
        <LandingCanvasBackdrop />
        <Header />
        <SmoothScrollProvider>
          {children}
          <Footer />
        </SmoothScrollProvider>
        <CustomCursor />
        <GoogleAnalyticsGate gaId={GA_MEASUREMENT_ID} />
      </body>
    </html>
  );
}
