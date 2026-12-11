export type Category = {
  slug: string;
  title: string;
  description: string;
  duration: string;
  bestFor: string;
};

export const siteName = "Soma House Spa";

export const spaPhotos = [
  { src: "/image/spa-images/Relaxing Foot Massage _ Spa Treatment.jpg", alt: "A therapist giving a relaxing foot massage" },
  { src: "/image/spa-images/Luxury Hot Stone Massage Spa Experience for Women in Abu Dhabi.jpg", alt: "A hot stone massage in a softly lit spa" },
  { src: "/image/spa-images/Massage Abu Dhabi _ Melt Your Stress Away at Aphrodite Beauty & Spa.jpg", alt: "A relaxing massage treatment" },
  { src: "/image/spa-images/Spa Facial Serenity Aesthetic.jpg", alt: "A soothing facial treatment" },
  { src: "/image/spa-images/Rosewood Luxury Spa, Sakinaka, Andheri East – Your Escape to Comfort & Tranquility.jpg", alt: "A calm spa setting" },
  { src: "/image/spa-images/Best Spas in Hyderabad _ Massage Spa Near Me _ Glory Wellness Spa.jpg", alt: "A peaceful wellness and spa scene" },
  { src: "/image/spa-images/Social Post Clould Spa beauty - SHINCY DO.jpg", alt: "A spa and beauty treatment scene" },
  { src: "/image/spa-images/Gift serenity this Mother’s Day with a glow and a….jpg", alt: "A thoughtful spa and self-care moment" },
  { src: "/image/spa-images/EVERY BODY NEEDS A MASSAGE 💆_♀️🌿.jpg", alt: "A restorative massage treatment" },
  { src: "/image/spa-images/Spa Near Me for Massage & Wellness.jpg", alt: "A relaxing spa massage" },
  { src: "/image/spa-images/1096626578038195315.jpg", alt: "A spa and wellness moment" },
  { src: "/image/spa-images/975381231871354088.jpg", alt: "A quiet spa treatment room" },
];

export const categories: Category[] = [
  {
    slug: "swedish-massage",
    title: "Swedish Massage",
    duration: "60 or 90 minutes",
    bestFor: "A calming, full-body reset",
    description: "Long, flowing massage strokes and gentle pressure ease you into a deeply relaxed state.",
  },
  {
    slug: "deep-tissue-massage",
    title: "Deep Tissue Massage",
    duration: "60 minutes",
    bestFor: "Focused work on tired muscles",
    description: "A slower, firmer massage tailored to areas that feel tight after a long week or workout.",
  },
  {
    slug: "aromatherapy-massage",
    title: "Aromatherapy Massage",
    duration: "60 minutes",
    bestFor: "A sensory, unhurried escape",
    description: "A gentle full-body massage paired with your choice of soothing aromatic oils.",
  },
  {
    slug: "hot-stone-ritual",
    title: "Hot Stone Ritual",
    duration: "75 minutes",
    bestFor: "Warmth and deep relaxation",
    description: "Smooth, warmed stones complement flowing massage techniques for a cocooning treatment.",
  },
  {
    slug: "radiance-facial",
    title: "Radiance Facial",
    duration: "60 minutes",
    bestFor: "A fresh, cared-for complexion",
    description: "A personalized facial with a gentle cleanse, exfoliation, mask and restorative massage.",
  },
  {
    slug: "body-polish",
    title: "Botanical Body Polish",
    duration: "45 minutes",
    bestFor: "Soft, refreshed skin",
    description: "A gentle botanical exfoliation followed by a nourishing application of body moisturizer.",
  },
  {
    slug: "head-shoulder-reset",
    title: "Head & Shoulder Reset",
    duration: "30 minutes",
    bestFor: "A little breathing room in a busy day",
    description: "A focused, relaxing treatment for the head, neck and shoulders, with pressure adjusted to you.",
  },
  {
    slug: "couples-spa-escape",
    title: "Couples Spa Escape",
    duration: "90 minutes",
    bestFor: "Time to unwind together",
    description: "A shared spa visit with side-by-side treatments, a quiet welcome and time to slow down.",
  },
];

export const blogposts = [
  { slug: "slow-down-ritual", title: "Make room for a slower day" },
  { slug: "choosing-a-massage", title: "Choosing a massage that feels right" },
  { slug: "first-spa-visit", title: "Your first visit to the spa" },
];

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = (configuredSiteUrl && !configuredSiteUrl.includes("your-production-domain.example")
  ? configuredSiteUrl
  : vercelHost ? `https://${vercelHost}` : "http://localhost:3000").replace(/\/+$/, "");
export const isProductionDeployment =
  process.env.NODE_ENV === "production" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const configuredPhoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER?.trim() ?? "";
const configuredWhatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "";
export const phoneNumber = configuredPhoneNumber || configuredWhatsAppNumber;
export const whatsAppNumber = (configuredWhatsAppNumber || configuredPhoneNumber).replace(/\D/g, "");
