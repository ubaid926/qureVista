import type { MetadataRoute } from "next";
import { absolute, live } from "./seo";

export default function robots(): MetadataRoute.Robots {
  // Allow crawlers to read the noindex directive on non-production pages.
  return { rules: { userAgent: "*", allow: "/" }, sitemap: live ? absolute("/sitemap.xml") : undefined };
}
