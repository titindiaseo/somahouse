export type Creator = {
  slug: string;
  name: string;
  area: string;
  image: string;
  room: string;
  tags: string[];
  status: "Preview";
};

export type Category = { slug: string; title: string; image: string; description: string };
export type Location = { slug: string; title: string; image: string; summary: string };

export const siteName = "CamSession";

const creatorSeeds = [
  ["aadhya", "Aadhya", "Indiranagar", "Just Chatting", ["Chat", "Hindi", "Kannada"]],
  ["aaradhya", "Aaradhya", "Whitefield", "Music Lounge", ["Music", "Telugu", "Hindi"]],
  ["aarzoo", "Aarzoo", "BTM Layout", "Late Night Lounge", ["Chat", "Urdu", "Hindi"]],
  ["aditi", "Aditi", "Jayanagar", "Just Chatting", ["Chat", "Malayalam", "Hindi"]],
  ["aliya", "Aliya", "Koramangala", "Music Lounge", ["Music", "Konkani", "Hindi"]],
  ["anjali", "Anjali", "HSR Layout", "Chill & Chat", ["Chat", "Hindi"]],
  ["ankita", "Ankita", "JP Nagar", "Just Chatting", ["Chat", "Kannada", "Hindi"]],
  ["bhoomika", "Bhoomika", "Malleshwaram", "Music Lounge", ["Music", "Kannada", "Tulu"]],
  ["chetana", "Chetana", "Marathahalli", "Chill & Chat", ["Chat", "Kannada", "Hindi"]],
  ["diana", "Diana", "Brigade Road", "Late Night Lounge", ["Chat", "Konkani", "Hindi"]],
  ["diksha", "Diksha", "Electronic City", "Just Chatting", ["Chat", "Hindi"]],
  ["divya", "Divya", "MG Road", "Music Lounge", ["Music", "Malayalam", "Hindi"]],
  ["drishti", "Drishti", "Hebbal", "Chill & Chat", ["Chat", "Hindi"]],
  ["geeta", "Geeta", "Banaswadi", "Creative Studio", ["Art", "Marathi", "Kannada"]],
  ["harshita", "Harshita", "KR Puram", "Music Lounge", ["Music", "Hindi"]],
  ["ishika", "Ishika", "Majestic", "Gaming", ["Gaming", "Gujarati", "Hindi"]],
  ["jasmin", "Jasmin", "RR Nagar", "Late Night Lounge", ["Chat", "Konkani", "Hindi"]],
  ["jenny", "Jenny", "Shivajinagar", "Just Chatting", ["Chat", "Malayalam", "Hindi"]],
  ["karishma", "Karishma", "Vijayanagar", "Music Lounge", ["Music", "Bengali", "Hindi"]],
  ["kavya", "Kavya", "Yeshwantpur", "Chill & Chat", ["Chat", "Kannada", "Hindi"]],
];

export const profileImages = Array.from(
  { length: 20 },
  (_, index) => `/image/creators/profile-${String(index + 1).padStart(2, "0")}.jpg`,
);

export const profiles: Creator[] = creatorSeeds.map(([slug, name, area, room, tags], index) => ({
  slug: String(slug),
  name: String(name),
  area: String(area),
  room: String(room),
  tags: tags as string[],
  image: profileImages[index],
  status: "Preview",
}));

const locationNames = [
  ["banaswadi", "Banaswadi"], ["brigade-road", "Brigade Road"], ["btm", "BTM Layout"],
  ["electronic-city", "Electronic City"], ["hebbal", "Hebbal"], ["hsr-layout", "HSR Layout"],
  ["indiranagar", "Indiranagar"], ["jayanagar", "Jayanagar"], ["jp-nagar", "JP Nagar"],
  ["koramanagala", "Koramangala"], ["kr-puram", "KR Puram"], ["majestic", "Majestic"],
  ["malleshwaram", "Malleshwaram"], ["marathahalli", "Marathahalli"], ["mg-road", "MG Road"],
  ["rr-nagar", "RR Nagar"], ["shivajinagar", "Shivajinagar"], ["vijayanagar", "Vijayanagar"],
  ["whitefield", "Whitefield"], ["yeshwantpur", "Yeshwantpur"],
];
export const locations: Location[] = locationNames.map(([slug, title]) => ({
  slug,
  title,
  image: `/image/locations/${slug}.jpg`,
  summary: `Explore CamSession creator rooms associated with ${title}. Creator location is shared only when they choose to publish it.`,
}));

export const categories: Category[] = [
  { slug: "just-chatting", title: "Just Chatting", image: "/image/categories/just-chatting.jpg", description: "Relaxed conversations and community hangouts." },
  { slug: "music-lounge", title: "Music Lounge", image: "/image/categories/music-lounge.jpg", description: "Music discovery, listening sessions and artist chats." },
  { slug: "chill-and-chat", title: "Chill & Chat", image: "/image/categories/chill-and-chat.jpg", description: "Easygoing rooms for friendly conversation." },
  { slug: "gaming", title: "Gaming", image: "/image/categories/gaming.jpg", description: "Play sessions, game talk and shared challenges." },
  { slug: "creative-studio", title: "Creative Studio", image: "/image/categories/creative-studio.jpg", description: "Art, making and creative work in progress." },
  { slug: "late-night-lounge", title: "Late Night Lounge", image: "/image/categories/late-night-lounge.jpg", description: "Wind down with a late-night community chat." },
];

export const blogposts = [
  { slug: "getting-started", title: "Getting started on CamSession" },
  { slug: "community-guidelines", title: "A better live community" },
  { slug: "creator-safety", title: "Creator safety and privacy" },
];

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = (configuredSiteUrl && !configuredSiteUrl.includes("your-production-domain.example")
  ? configuredSiteUrl
  : vercelHost ? `https://${vercelHost}` : "http://localhost:3000").replace(/\/+$/, "");
export const isProductionDeployment = process.env.VERCEL_ENV === "production";
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
