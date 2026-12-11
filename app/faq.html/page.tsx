import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { faqs } from "@/components/SiteFaq";

export const metadata: Metadata = createPageMetadata({ title: "Spa FAQs", description: "Answers about Soma House Spa treatments, comfort and appointments.", path: "/faq.html" });

export default function Page() {
  return <><section className="page-hero"><div className="wrap"><div className="eyebrow">A LITTLE REASSURANCE</div><h1 className="page-title">Frequently asked questions.</h1><p className="muted">A few details to help you feel comfortable before your appointment.</p></div></section><section className="page-content wrap"><div className="faq-list">{faqs.map((faq, index) => <details className="tile faq-item" key={faq.question}><summary><span className="eyebrow">{String(index + 1).padStart(2, "0")}</span><h2>{faq.question}</h2></summary><p className="muted">{faq.answer}</p></details>)}</div></section></>;
}
