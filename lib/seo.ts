import type { Metadata } from "next";
import { isProductionDeployment, siteName, siteUrl } from "@/lib/data";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  image = "/soma-house-og.svg",
  noindex = false,
  keywords,
}: PageMetadataOptions): Metadata {
  const canonical = new URL(path, `${siteUrl}/`).toString();
  const imageUrl = new URL(image, `${siteUrl}/`).toString();

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical },
    robots: {
      index: noindex ? false : isProductionDeployment,
      follow: noindex ? false : isProductionDeployment,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName,
      title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
