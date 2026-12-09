import portfolioImage from "@/assets/portfolioImage.jpeg";
import portfolioImage2 from "@/assets/portfolioImage2.jpeg";
import foodPromotions from "@/assets/WhatsApp Image 2026-12-06 at 12.05.07 AM.jpeg";
import foodAndDrinkPrint from "@/assets/WhatsApp Image 2026-12-06 at 6.54.01 PM.jpeg";
import lindenHousePrint from "@/assets/WhatsApp Image 2026-12-06 at 6.54.09 PM.jpeg";
import socialCampaigns from "@/assets/WhatsApp Image 2026-12-06 at 7.04.56 PM.jpeg";
import promotionalPrint from "@/assets/WhatsApp Image 2026-12-06 at 7.06.30 PM.jpeg";

export const featuredProjects = [
  {
    id: "food-promotions",
    category: "Social Media Design",
    title: "Restaurant Promotions",
    image: foodPromotions.src,
  },
  {
    id: "linden-house",
    category: "Print Design",
    title: "Linden House Print Collection",
    image: lindenHousePrint.src,
  },
  {
    id: "social-campaigns",
    category: "Social Media Design",
    title: "Social Media Campaigns",
    image: socialCampaigns.src,
  },
  {
    id: "food-and-drink-print",
    category: "Print Design",
    title: "Food & Drink Print Collection",
    image: foodAndDrinkPrint.src,
  },
  {
    id: "promotional-print",
    category: "Print Design",
    title: "Flyers, Posters & Brochures",
    image: promotionalPrint.src,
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
