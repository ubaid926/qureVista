import type { StaticImageData } from "next/image";
import portfolioImage from "@/assets/portfolioImage.jpeg";
import portfolioImage2 from "@/assets/portfolioImage2.jpeg";
import foodPromotions from "@/assets/restaurant-social-media-design.webp";
import lindenHousePrint from "@/assets/restaurant-menu-print-design.webp";
import socialCampaigns from "@/assets/social-media-campaign-design.webp";
import promotionalPrint from "@/assets/flyers-posters-brochures-design.webp";

type FeaturedProject = {
  id: string;
  category: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  caseStudy: { url: string; available: boolean };
  isConcept?: boolean;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "promotional-print",
    category: "Print Design",
    title: "Flyers, Posters & Brochures",
    description:
      "Business flyers, event posters and healthcare brochures designed for clear messaging and print-ready quality.",
    image: promotionalPrint,
    alt: "Flyers, event poster and brochure designs created by Qure Vista graphic design agency",
    caseStudy: { url: "/portfolio/flyers-posters-brochures/", available: false },
  },
  {
    id: "food-promotions",
    category: "Social Media Design",
    title: "Restaurant Promotions",
    description:
      "Mouth-watering social media posts for pizza, burgers, desserts and noodles that drive orders and engagement.",
    image: foodPromotions,
    alt: "Restaurant social media post designs for pizza, burger and dessert promotions",
    caseStudy: { url: "/portfolio/restaurant-promotions/", available: false },
  },
  {
    id: "linden-house",
    category: "Print Design",
    title: "Linden House Print Collection",
    description:
      "A complete print set for a restaurant and bar: menus, seasonal lunch flyers and event posters in one consistent style.",
    image: lindenHousePrint,
    alt: "Linden House restaurant menu, flyer and poster print design collection",
    caseStudy: { url: "/portfolio/linden-house-print/", available: false },
  },
  {
    id: "social-campaigns",
    category: "Social Media Design",
    title: "Social Media Campaigns",
    description:
      "Consistent multi-brand campaign designs for food, skincare, coffee and salon businesses.",
    image: socialCampaigns,
    alt: "Social media campaign designs for food, skincare, coffee and salon brands",
    caseStudy: { url: "/portfolio/social-media-campaigns/", available: false },
  },
];

export const projects = [
  {
    id: 1,
    category: "Brand Identity",
    title: "Luxe Noir Branding",
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80",
    description:
      "A monochrome identity concept built around a restrained wordmark, bold typography, and a consistent set of brand assets.",
  },
  {
    id: 2,
    category: "Packaging",
    title: "Product Design",
    image: portfolioImage.src,
    description:
      "A packaging concept that uses clear label hierarchy and a flexible layout to make products easy to recognise across a range.",
  },
  {
    id: 3,
    category: "Print Design",
    title: "Editorial Layout",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    description:
      "An editorial concept that pairs a structured grid and strong type hierarchy with page layouts that give photography room to breathe.",
  },
  {
    id: 4,
    category: "Social Media",
    title: "Campaign Graphics",
    image: portfolioImage2.src,
    description:
      "A campaign concept with matching post, story, and ad layouts that keep the main message clear across formats.",
  },
  {
    id: 5,
    category: "Packaging",
    title: "Luxury Packaging",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    description:
      "A premium packaging concept that uses understated type and material contrast to carry a consistent look from box to label.",
  },
];
