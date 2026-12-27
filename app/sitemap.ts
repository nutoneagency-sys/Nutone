import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import {
  FAQ_LAST_MODIFIED,
  OG_IMAGE_PATH,
  PRICING_LAST_MODIFIED,
  SERVICES_LAST_MODIFIED,
  SITE_LAST_MODIFIED,
  SITE_URL,
} from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  if (!SITE_URL) {
    return [];
  }

  return [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: SERVICES_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.95,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: PRICING_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: FAQ_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
  ];
}
