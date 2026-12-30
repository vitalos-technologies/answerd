import type { MetadataRoute } from "next"
import { LISTED_IN_SEARCH, SITE_URL } from "@/content/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(LISTED_IN_SEARCH ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  }
}
