import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({ title: "Spa FAQs", description: "Answers about Soma House Spa treatments, comfort and appointments.", path: "/faq.html" });

export default function Page() {
  return <><section className="page-hero"><div className="wrap"><div className="eyebrow">A LITTLE REASSURANCE</div><h1 className="page-title">Frequently asked questions.</h1><p className="muted">Twelve answers selected for spa planning, treatments and guest comfort.</p></div></section><section className="page-content wrap"><p className="muted">Choose a question in the FAQ section below to read more. If you need a detail specific to your appointment, contact the spa directly.</p></section></>;
}
