import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { OG_IMAGE_PATH, SITE_LAST_MODIFIED, SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  return [
    {
      url: SITE_URL,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
    {
      url: `${SITE_URL}/pricing`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
  ];
}
