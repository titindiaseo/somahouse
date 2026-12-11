"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

const banners = [
  { src: "/image/banners/download (1).jpg", alt: "Botanical leaves and potted plants in a calm spa setting", position: "left center" },
  { src: "/image/banners/download.jpg", alt: "A warmly lit massage room prepared for a spa visit", position: "center" },
  { src: "/image/spa-images/Spa Facial Serenity Aesthetic.jpg", alt: "A therapist performing a relaxing facial treatment", position: "center" },
  { src: "/image/spa-images/Luxury Hot Stone Massage Spa Experience for Women in Abu Dhabi.jpg", alt: "A hot stone massage in a candlelit spa", position: "center" },
  { src: "/image/spa-images/Massage Abu Dhabi _ Melt Your Stress Away at Aphrodite Beauty & Spa.jpg", alt: "A soothing hot stone massage treatment", position: "center" },
  { src: "/image/spa-images/Rosewood Luxury Spa, Sakinaka, Andheri East – Your Escape to Comfort & Tranquility.jpg", alt: "A relaxing massage in a softly lit spa", position: "center" },
  { src: "/image/spa-images/Relaxing Foot Massage _ Spa Treatment.jpg", alt: "A therapist giving a relaxing foot massage", position: "center" },
];

const pageBanners: Record<string, number> = {
  "/": 0,
  "/about.html": 2,
  "/treatments.html": 3,
  "/blog.html": 1,
  "/contact-us.html": 4,
  "/faq.html": 6,
  "/gallery.html": 5,
  "/location.html": 0,
  "/price.html": 3,
  "/privacy.html": 2,
  "/terms.html": 1,
};

function bannerIndexForPath(pathname: string) {
  const assigned = pageBanners[pathname];
  if (assigned !== undefined) return assigned;

  let hash = 0;
  for (const character of pathname.toLowerCase()) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }
  return hash % banners.length;
}

export default function SiteBanner() {
  const pathname = usePathname() ?? "/";
  const banner = banners[bannerIndexForPath(pathname)];

  return <section className="site-banner" aria-label="Soma House Spa">
    <div className="site-banner-photo">
      <Image src={banner.src} alt={banner.alt} fill priority sizes="(max-width: 760px) 52vw, 520px" style={{ objectPosition: banner.position }} />
    </div>
    <div className="site-banner-shade" aria-hidden="true" />
    <div className="site-banner-content"><div><span>A QUIETER KIND OF CARE</span><h2>Make room to exhale.</h2></div></div>
  </section>;
}
