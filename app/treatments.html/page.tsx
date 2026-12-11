import type { Metadata } from "next";
import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";
import { categories } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Spa treatments",
  description: "Explore massage, facial and body treatments at Soma House Spa.",
  path: "/treatments.html",
});

export default function Page() {
  return <>
    <section className="page-hero"><div className="wrap"><div className="eyebrow">THE TREATMENT MENU</div><h1 className="page-title">Find the pause you need.</h1><p className="muted">Choose from thoughtful massage, facial and body rituals. Every treatment can be adjusted to your comfort.</p></div></section>
    <section className="page-content wrap">
      <div className="category-grid">{categories.map((service, index) => <CategoryCard key={service.slug} category={service} index={index} description={`${service.duration} · ${service.bestFor}. ${service.description}`} />)}</div>
      <div className="panel spa-menu-note"><div><div className="eyebrow">NOT SURE WHERE TO BEGIN?</div><h2>We can help you choose.</h2><p className="muted">Tell us how you would like to feel and how much time you have. We’ll help you find a good place to start.</p></div><Link className="btn" href="/contact-us.html">Ask about a treatment <span>↗</span></Link></div>
    </section>
    <section className="section soft-section"><div className="wrap"><div className="section-head"><div><div className="eyebrow">A SIMPLE WAY TO CHOOSE</div><h2>Begin with what you need.</h2><p className="muted">The menu is a starting point. You can tell us more about how you want the treatment to feel when you enquire.</p></div></div><div className="spa-visit-details"><article><span>01</span><h3>Choose a style</h3><p>Flowing massage, focused muscle work, a facial or a body polish each offers a different kind of care.</p></article><article><span>02</span><h3>Choose your time</h3><p>Session lengths range from 30 to 90 minutes, with some treatments available in more than one duration.</p></article><article><span>03</span><h3>Share your preferences</h3><p>Tell us your preferred pressure, focus and any sensitivities or areas you would like us to avoid.</p></article><article><span>04</span><h3>Confirm the details</h3><p>We’ll confirm current rates, availability, location and appointment terms before your visit.</p></article></div></div></section>
    <section className="section">
      <div className="wrap spa-menu-faq">
        <div>
          <div className="eyebrow">BEFORE YOU BOOK</div>
          <h2>A few helpful answers.</h2>
        </div>
        <div>
          <details>
            <summary>Can I ask for a different pressure?</summary>
            <p>Yes. Tell your therapist what feels comfortable and ask for an adjustment at any time.</p>
          </details>
          <details>
            <summary>Are rates shown online?</summary>
            <p>Current rates are confirmed directly when you enquire. Ask for the full price and any appointment terms before confirming.</p>
          </details>
          <details>
            <summary>What if I am not sure which treatment to choose?</summary>
            <p>Share how much time you have and what kind of experience you are looking for. The spa can suggest a place to start.</p>
          </details>
          <Link className="text-link" href="/faq.html">See all spa FAQs →</Link>
        </div>
      </div>
    </section>
  </>;
}
