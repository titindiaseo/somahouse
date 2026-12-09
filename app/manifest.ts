import type { MetadataRoute } from "next";
import { siteName } from "@/lib/data";
export default function manifest(): MetadataRoute.Manifest { return { name: siteName, short_name: siteName, description: "Creator rooms, live video community and conversation.", start_url: "/", scope: "/", display: "standalone", background_color: "#15121f", theme_color: "#15121f", lang: "en" }; }
