import type { StaticImageData } from "next/image";

type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  homepage: {
    name: string;
    bio: string;
    profileLabel: string;
    photo: { filename: string; alt: string; src?: StaticImageData };
  };
};

export const team: TeamMember[] = [
  {
    id: 1,
    name: "A. RAZA",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    bio: "Sets the visual direction for each project and helps the team turn a brief into design decisions the client can use.",
    homepage: {
      name: "A. Raza",
      bio: "Leads creative strategy and brand direction across all projects.",
      profileLabel: "View A. Raza’s profile",
      photo: {
        filename: "a-raza-creative-director.webp",
        alt: "A. Raza, Creative Director at Qure Vista graphic design agency",
      },
    },
  },
  {
    id: 2,
    name: "S. MALIK",
    role: "Brand Designer",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
    bio: "Builds logo systems, colour palettes, and brand guidelines that help teams use their identity consistently across print and digital.",
    homepage: {
      name: "S. Malik",
      bio: "Creates logos and brand identities that build trust.",
      profileLabel: "View S. Malik’s profile",
      photo: {
        filename: "s-malik-brand-designer.webp",
        alt: "S. Malik, Brand Designer at Qure Vista",
      },
    },
  },
  {
    id: 3,
    name: "N. KHAN",
    role: "Packaging Designer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
    bio: "Designs product labels, boxes, and packaging mockups with a focus on making key information easy to find on the shelf.",
    homepage: {
      name: "N. Khan",
      bio: "Designs product packaging and labels with strong shelf impact.",
      profileLabel: "View N. Khan’s profile",
      photo: {
        filename: "n-khan-packaging-designer.webp",
        alt: "N. Khan, Packaging Designer at Qure Vista",
      },
    },
  },
  {
    id: 4,
    name: "L. AHMED",
    role: "Motion Designer",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
    bio: "Turns static brand assets into logo animations, social reels, and campaign graphics that work across screen sizes.",
    homepage: {
      name: "L. Ahmed",
      bio: "Brings brands to life with motion graphics and animation.",
      profileLabel: "View L. Ahmed’s profile",
      photo: {
        filename: "l-ahmed-motion-designer.webp",
        alt: "L. Ahmed, Motion Designer at Qure Vista",
      },
    },
  },
  {
    id: 5,
    name: "M. HASSAN",
    role: "Print Specialist",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
    bio: "Lays out posters, brochures, and catalogues, then prepares files for print with the right colours, margins, and bleed.",
    homepage: {
      name: "M. Hassan",
      bio: "Ensures every design is print-ready and colour-accurate.",
      profileLabel: "View M. Hassan’s profile",
      photo: {
        filename: "m-hassan-print-specialist.webp",
        alt: "M. Hassan, Print Specialist at Qure Vista",
      },
    },
  },
];
