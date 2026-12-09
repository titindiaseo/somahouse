import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { faqs } from "@/components/SiteFaq";
export const metadata: Metadata = createPageMetadata({ title: "CamSession FAQ", description: "Answers about rooms, creators, safety and the CamSession preview.", path: "/faq.html" });
export default function Page() { return <><section className="page-hero"><div className="wrap"><div className="eyebrow">CAMSESSION HELP</div><h1 className="page-title">Frequently asked questions</h1><p className="muted">Answers about rooms, creators and the preview experience.</p></div></section><section className="page-content wrap"><div className="faq-list">{faqs.map((faq,index)=><details className="tile faq-item" key={faq.question}><summary><span className="eyebrow">{String(index+1).padStart(2,"0")}</span><h2>{faq.question}</h2></summary><p className="muted">{faq.answer}</p></details>)}</div></section></>; }
