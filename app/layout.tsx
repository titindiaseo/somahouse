import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import SiteBanner from "@/components/SiteBanner";
import Footer from "@/components/Footer";
import SiteLocations from "@/components/SiteLocations";
import SiteFaq, { faqs } from "@/components/SiteFaq";
import { isProductionDeployment, siteName, siteUrl } from "@/lib/data";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} | Live rooms, real connection`, template: `%s | ${siteName}` },
  description: "Discover creator rooms, meet people and explore the CamSession video community.",
  applicationName: siteName,
  robots: { index: isProductionDeployment, follow: isProductionDeployment },
  openGraph: { type: "website", siteName, title: `${siteName} | Live rooms, real connection`, description: "Find your room. Feel the connection." },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#15121f" };
const organizationSchema = { "@context": "https://schema.org", "@type": "Organization", "@id": `${siteUrl}/#organization`, name: siteName, url: siteUrl, description: "A creator and community video room platform." };
const websiteSchema = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: siteName, inLanguage: "en", publisher: { "@id": `${siteUrl}/#organization` } };
const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema, faqSchema]) }}/><Header/><SiteBanner/><main>{children}</main><SiteLocations/><SiteFaq/><Footer/></body></html>;
}
