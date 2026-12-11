import type { MetadataRoute } from "next";
import { siteUrl, categories, blogposts } from "@/lib/data";
import { metroLocations } from "@/lib/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const modified = new Date();
  const paths = [
    "/",
    "/about.html",
    "/treatments.html",
    ...categories.map((x) => `/treatments/${x.slug}.html`),
    "/blog.html",
    ...blogposts.map((x) => `/blog/${x.slug}.html`),
    "/contact-us.html",
    "/faq.html",
    "/gallery.html",
    "/location.html",
    ...metroLocations.map((location) => `/location/${location.slug}`),
    "/price.html",
    "/privacy.html",
    "/terms.html",
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: modified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/"
        ? 1
        : ["/treatments.html", "/location.html"].includes(path)
          ? 0.8
          : path.startsWith("/location/")
            ? 0.7
          : 0.5,
  }));
}

