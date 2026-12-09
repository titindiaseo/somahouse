import type { MetadataRoute } from "next";
import { siteUrl, categories, locations, profiles, blogposts } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const modified = new Date();
  const paths = [
    "/",
    "/about.html",
    "/creators.html",
    "/Category.html",
    ...categories.map((x) => `/Category/${x.slug}.html`),
    "/blog.html",
    ...blogposts.map((x) => `/blog/${x.slug}.html`),
    "/contact-us.html",
    "/faq.html",
    "/gallery.html",
    "/location.html",
    ...locations.map((x) => `/location/${x.slug}.html`),
    "/price.html",
    "/privacy.html",
    "/terms.html",
    ...profiles.map((x) => `/profile/${x.slug}.html`),
    "/videos.html",
  ];

  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: modified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority:
      path === "/"
        ? 1
        : ["/Category.html", "/location.html", "/creators.html"].includes(path)
          ? 0.8
          : 0.5,
  }));
}

