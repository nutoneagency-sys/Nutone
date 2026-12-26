import type { MetadataRoute } from "next";
import {
  BRAND_ICON_PNG_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} — Hybrid Digital Agency & Creative Studio`,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#F2F5FC",
    theme_color: "#4169E1",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: BRAND_ICON_PNG_PATH,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
