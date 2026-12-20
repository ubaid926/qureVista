export type Testimonial = {
  id: string;
  quote: string;
  fullName: string;
  role: string;
  company: string;
  image: `/${string}` | `https://images.unsplash.com/${string}` | null;
  imageAlt: string | null;
  approved: boolean;
};

export const testimonialsConfig = {
  enabled: true,
  googleReviewsUrl: "",
};

// Add genuine reviews here. Store optional photos in public/ and use a root-relative path.
export const approvedTestimonials: Testimonial[] = [];

export function getGoogleReviewsUrl(value: string) {
  const url = URL.parse(value);
  if (!url || url.protocol !== "https:" || url.username || url.password || url.port) {
    return null;
  }

  const { hostname, pathname, searchParams } = url;
  if (hostname === "g.page" && /^\/r\/[\w-]+(?:\/review)?\/?$/.test(pathname)) {
    return url.href;
  }

  if (hostname === "maps.app.goo.gl" && /^\/[\w-]+\/?$/.test(pathname)) {
    return url.href;
  }

  if (hostname === "search.google.com" && /^\/local\/(?:reviews|writereview)\/?$/.test(pathname)) {
    return searchParams.get("placeid") ? url.href : null;
  }

  if (["google.com", "www.google.com", "google.co.uk", "www.google.co.uk", "maps.google.com"].includes(hostname)) {
    if (/^\/maps\/place\/[^/]+/.test(pathname) ||
      (/^\/maps\/search\/?$/.test(pathname) && searchParams.get("query_place_id")) ||
      (/^\/(?:maps|search)\/?$/.test(pathname) && (searchParams.get("cid") || searchParams.get("ludocid")))) {
      return url.href;
    }
  }

  return null;
}
