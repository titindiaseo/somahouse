"use client";

import { usePathname } from "next/navigation";
import { getPageFaqs } from "@/lib/page-faqs";

function FaqItem({ item, index }: { item: { question: string; answer: string }; index: number }) {
  return <details className="site-faq-item"><summary><span className="site-faq-number">{String(index + 1).padStart(2, "0")}</span><span className="site-faq-question">{item.question}</span><span className="site-faq-icon">+</span></summary><p>{item.answer}</p></details>;
}

export default function SiteFaq() {
  const pathname = usePathname() || "/";
  const faqs = getPageFaqs(pathname);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="site-faq-section" aria-labelledby="site-faq-title">
      <div className="wrap">
        <div className="site-faq-heading"><div><div className="eyebrow">PAGE-SPECIFIC ANSWERS</div><h2 id="site-faq-title">Questions, answered<span>.</span></h2><p>Helpful details chosen for this page and your next step.</p></div></div>
        <div className="site-faq-columns">
          {[faqs.slice(0, 6), faqs.slice(6, 12)].map((column, columnIndex) => <div className="site-faq-column" key={columnIndex}>{column.map((item, index) => <FaqItem key={item.question} item={item} index={columnIndex * 6 + index} />)}</div>)}
        </div>
      </div>
    </section>
  </>;
}
