import type { MetadataRoute } from "next";
import { siteName } from "@/lib/data";
export default function manifest(): MetadataRoute.Manifest { return { name: siteName, short_name: "Soma House", description: "Thoughtful spa rituals for a softer pace.", start_url: "/", scope: "/", display: "standalone", background_color: "#f5f2e9", theme_color: "#455c4c", lang: "en", icons: [{ src: "/soma-house-mark.svg", sizes: "any", type: "image/svg+xml" }] }; }
