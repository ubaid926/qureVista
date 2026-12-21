import type { Metadata } from "next";
import { companyName } from "./contact/contactDetails";

function configuredOrigin() {
  const url = URL.parse(process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "");
  if (!url || url.protocol !== "https:" || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash || !url.hostname.includes(".") ||
      /(?:^|\.)(localhost|local|example|test|invalid)$|^\d+\.\d+\.\d+\.\d+$|^example\.(com|org|net)$/i.test(url.hostname)) return;
  return url.origin;
}

export const siteUrl = configuredOrigin();
export const live = !!siteUrl && process.env.NODE_ENV === "production" &&
  (!process.env.SITE_ENV || process.env.SITE_ENV === "production") &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production") &&
  (!process.env.CONTEXT || process.env.CONTEXT === "production");

export function absolute(path: string) {
  return siteUrl ? new URL(path, siteUrl).href : undefined;
}

export const businessDescription = "UK graphic design agency creating logos, brand identities, packaging, social media and print designs.";
// Social previews need absolute URLs even before a canonical domain is configured.
const socialOrigin = siteUrl ?? "https://qurevista.netlify.app";
export const shareImage = "/images/qure-vista-social-preview-v2.png";

type Options = {
  index?: boolean;
  image?: string;
  alt?: string;
  article?: { author: string; datePublished: string };
};

export function pageSeo(path: string, title: string, description: string, options: Options = {}): Metadata {
  const canonical = absolute(path);
  const url = new URL(path, socialOrigin).href;
  const image = {
    url: new URL(options.image ?? shareImage, socialOrigin).href,
    alt: options.alt ?? "Qure Vista graphic design agency logo",
  };
  const ogImage = options.image ? image : { ...image, width: 1200, height: 630, type: "image/png" };
  const article = options.article;
  return {
    title, description,
    robots: { index: live && options.index !== false, follow: live },
    alternates: canonical ? { canonical } : undefined,
    authors: article ? [{ name: article.author }] : undefined,
    openGraph: {
      ...(article ? { type: "article", publishedTime: article.datePublished, authors: [article.author] } : { type: "website" }),
      siteName: companyName, locale: "en_GB", title, description, url, images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const pages = {
  "/": ["UK Graphic Design Agency | Qure Vista", businessDescription],
  "/about": ["About Qure Vista | UK Graphic Design Studio", "Meet the studio behind Qure Vista and see how we take UK branding, packaging and print projects from the first brief to finished artwork."],
  "/services": ["Graphic Design Services for UK Businesses | Qure Vista", "Explore six design services, from logos and stationery to packaging, print, social media graphics and website design for UK businesses."],
  "/portfolio": ["Graphic Design Portfolio | Qure Vista", "Browse design concepts for brand identities, packaging, editorial layouts and social media campaigns from the Qure Vista studio."],
  "/team": ["Our Graphic Design Team | Qure Vista", "Meet the people working on creative direction, graphic design, project management and client support at Qure Vista."],
  "/contact": ["Get a Free Graphic Design Quote | Qure Vista", "Tell Qure Vista about your logo, packaging, print or digital design project. Request a free, no-obligation quote or call the studio."],
  "/blog": ["Branding & Graphic Design Blog | Qure Vista", "Practical design guides for UK businesses covering brand identity, packaging, print artwork and social media campaigns."],
  "/privacy-policy": ["Privacy Policy | Qure Vista", "How Qure Vista handles project enquiries, contact details, newsletter preferences and requests about personal information."],
  "/terms-and-conditions": ["Terms & Conditions | Qure Vista", "Read the draft terms for using the Qure Vista website, requesting design quotes, supplying artwork and approving projects."],
  "/cookie-policy": ["Cookie Policy | Qure Vista", "Find out how Qure Vista stores cookie preferences and how to change your choices for optional services."],
} as const;

export function staticSeo(path: keyof typeof pages, index = true) {
  const [title, description] = pages[path];
  return pageSeo(path, title, description, { index });
}
