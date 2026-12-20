import type { MetadataRoute } from "next";
import { articles } from "./blog/catalog";
import { services } from "./services/catalog";
import { absolute, live } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!live) return [];
  const published = articles.filter(article => article.publication);
  return [
    "/", "/about", "/services", "/portfolio", "/team", "/contact",
    ...(published.length ? ["/blog"] : []),
    ...services.map(service => `/services/${service.id}`),
    ...published.map(post => `/blog/${post.slug}`),
  ].map(path => ({ url: absolute(path)! }));
}
