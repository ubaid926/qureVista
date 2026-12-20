import charlotteWilson from "@/assets/teamImages/Charlotte Wilson.jpeg";
import emmaLaurent from "@/assets/teamImages/Emma Laurent.jpeg";
import isabelleMoreau from "@/assets/teamImages/Isabelle Moreau.jpeg";
import richardHayes from "@/assets/teamImages/Richard Hayes.jpeg";
import victoriaCollins from "@/assets/teamImages/Victoria Collins.jpeg";
import williamBennett from "@/assets/teamImages/William Bennett .jpeg";

export const team = [
  {
    id: 1,
    name: "William Bennett",
    role: "Founder & CEO",
    image: williamBennett,
    bio: "Sets Qure Vista’s direction and leads the studio.",
  },
  {
    id: 2,
    name: "Charlotte Wilson",
    role: "Creative Director",
    image: charlotteWilson,
    bio: "Leads creative strategy and brand direction across all projects.",
  },
  {
    id: 3,
    name: "Emma Laurent",
    role: "Senior Graphic Designer",
    image: emmaLaurent,
    bio: "Designs visual identities and graphics for print and digital.",
  },
  {
    id: 4,
    name: "Richard Hayes",
    role: "Operations Manager",
    image: richardHayes,
    bio: "Oversees day-to-day studio operations and coordinates the team’s work.",
  },
  {
    id: 5,
    name: "Victoria Collins",
    role: "Business Development Manager",
    image: victoriaCollins,
    bio: "Builds client relationships and develops new business opportunities.",
  },
  {
    id: 6,
    name: "Isabelle Moreau",
    role: "Project Manager",
    image: isabelleMoreau,
    bio: "Coordinates project timelines and keeps clients informed from brief to delivery.",
  },
].map((member) => ({
  ...member,
  imageAlt: `${member.name}, ${member.role} at Qure Vista`,
}));
