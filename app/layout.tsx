import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import SiteBanner from "@/components/SiteBanner";
import Footer from "@/components/Footer";
import FloatingContactActions from "@/components/FloatingContactActions";
import SiteFaq, { faqs } from "@/components/SiteFaq";
import { isProductionDeployment, siteName, siteUrl } from "@/lib/data";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Spa & Wellness`,
    template: `%s | ${siteName}`,
  },
  description:
    "A thoughtful spa experience with massage, facials and restorative body rituals. Make room to exhale at Soma House Spa.",
  keywords: ["Soma House Spa", "spa and wellness", "massage treatments", "facial treatments", "wellness spa"],
  applicationName: siteName,
  icons: { icon: "/soma-house-mark.svg" },
  robots: { index: isProductionDeployment, follow: isProductionDeployment },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} | Spa & Wellness`,
    description: "Thoughtful spa rituals for a softer pace.",
  },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#455c4c",
};
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "DaySpa",
  "@id": `${siteUrl}/#organization`,
  name: siteName,
  url: siteUrl,
  description: "A spa and wellness studio offering massage, facials and restorative body treatments.",
};
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  url: siteUrl,
  name: siteName,
  inLanguage: "en",
  publisher: { "@id": `${siteUrl}/#organization` },
};
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              organizationSchema,
              websiteSchema,
              faqSchema,
            ]),
          }}
        />
        <Header />
        <SiteBanner />
        <main>{children}</main>
        <SiteFaq />
        <Footer />
        <FloatingContactActions />
      </body>
    </html>
  );
}
