"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
const banners = [
  { src: "/image/banners/pnd.jpg", alt: "CamSession creator community artwork" },
  { src: "/image/banners/_3.jpg", alt: "CamSession live video community artwork" },
  { src: "/image/banners/download.jpg", alt: "CamSession creator room artwork" },
  { src: "/image/banners/download (1).jpg", alt: "CamSession video chat community artwork" },
];
function bannerIndex(path: string) { let hash = 0; for (const character of path.toLowerCase()) hash = (hash * 31 + character.charCodeAt(0)) >>> 0; return hash % banners.length; }
export default function SiteBanner() {
  const banner = banners[bannerIndex(usePathname() ?? "/")];
  return <section className="site-banner" aria-label="CamSession creator community"><Image src={banner.src} alt={banner.alt} fill priority unoptimized sizes="100vw"/><div className="site-banner-shade" aria-hidden="true"/><div className="site-banner-content"><div><span>CAMSESSION · CREATOR COMMUNITY</span><h2>Find your room.</h2></div></div></section>;
}
