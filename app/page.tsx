import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogposts, categories, spaPhotos } from "@/lib/data";
import CategoryCard from "@/components/CategoryCard";
import SiteLocations from "@/components/SiteLocations";
import ReviewSection from "@/components/ReviewSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Spa & wellness",
  description: "Thoughtful massage, facial and body treatments at Soma House Spa. Make room to exhale.",
  path: "/",
  keywords: ["spa and wellness", "massage treatments", "facial treatments", "Soma House Spa", "spa city guide"],
});

export default function Home() {
  const journalDescriptions = [
    "Small ways to give yourself a softer start, even on a busy day.",
    "A clear guide to massage pressure, style and choosing what feels right.",
    "What to expect and what to share before your first spa appointment.",
  ];
  const journalImages = [spaPhotos[7], spaPhotos[2], spaPhotos[4]];
  return (
    <>
      <section className="hero home-hero spa-home-hero">
        <video className="spa-home-video-background" autoPlay loop muted playsInline preload="metadata" poster={spaPhotos[0].src} aria-hidden="true">
          <source src="/image/video/Soma%20House.mp4" type="video/mp4" />
        </video>
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <div className="eyebrow"><i /> SPA · BODY · MIND</div>
            <h1>A softer pace<br /><em>starts here.</em></h1>
            <p>Step away from the rush. Settle into a thoughtful massage, a restorative facial or a quiet moment made just for you.</p>
            <div className="hero-actions">
              <Link className="btn" href="/contact-us.html">Book a treatment <span>↗</span></Link>
              <Link className="text-link" href="/treatments.html">Explore treatments →</Link>
            </div>
            <div className="hero-proof"><span>✳ Care shaped around you</span><span>✳ A moment to reset</span></div>
          </div>
          <div className="hero-art">
            <div className="spa-hero-photo">
              <Image src={spaPhotos[0].src} alt={spaPhotos[0].alt} fill priority sizes="(max-width: 760px) 90vw, 42vw" />
              <div className="spa-photo-caption"><span>SOMA HOUSE SPA</span><strong>A little room to breathe.</strong></div>
            </div>
            <div className="floating-note"><b>Come as you are</b><span>Leave a little lighter.</span></div>
          </div>
        </div>
      </section>

      <section className="stats-strip spa-values-strip"><div className="wrap stats-row">
        <div><strong>08</strong><span>Signature treatments</span></div>
        <div><strong>30–90</strong><span>Minutes to unwind</span></div>
        <div><strong>CARE</strong><span>Comfort comes first</span></div>
        <div><strong>YOU</strong><span>At the centre of it</span></div>
      </div></section>

      <section className="section spa-treatment-section"><div className="wrap">
        <div className="section-head"><div><div className="eyebrow">THE TREATMENT MENU</div><h2>Choose your kind of calm.</h2><p className="muted">From focused relief to a full-body reset, find the ritual that feels right today.</p></div><Link href="/treatments.html" className="arrow">ALL TREATMENTS ↗</Link></div>
        <div className="category-grid">{categories.slice(0, 4).map((service, index) => <CategoryCard key={service.slug} category={service} index={index} description={service.description} />)}</div>
      </div></section>

      <section className="section spa-feeling-section"><div className="wrap">
        <div className="section-head"><div><div className="eyebrow">START WITH HOW YOU FEEL</div><h2>What would feel good today?</h2><p className="muted">There is no wrong reason to take a pause. Let the kind of care you want guide your choice.</p></div></div>
        <div className="spa-feeling-grid">
          <Link href="/treatments/swedish-massage.html"><span>01 · LET GO</span><h3>Unwind from the day</h3><p>Choose flowing, gentle massage and let the pace soften one moment at a time.</p><i>Explore Swedish massage ↗</i></Link>
          <Link href="/treatments/deep-tissue-massage.html"><span>02 · RESET</span><h3>Focus on tired muscles</h3><p>Talk through pressure and areas of focus before settling into slower, firmer massage.</p><i>Explore deep tissue ↗</i></Link>
          <Link href="/treatments/radiance-facial.html"><span>03 · REFRESH</span><h3>Make time for your skin</h3><p>A gentle facial ritual creates a little room for care, comfort and a fresh feeling.</p><i>Explore facials ↗</i></Link>
        </div>
      </div></section>

      <section className="section soft-section spa-approach-section"><div className="wrap cam-feature-layout">
        <div className="spa-approach-art"><Image src={spaPhotos[3].src} alt={spaPhotos[3].alt} fill sizes="(max-width: 760px) 90vw, 45vw"/><div className="spa-photo-caption"><span>THE SOMA HOUSE APPROACH</span><strong>Care begins by listening.</strong></div></div>
        <div><div className="eyebrow">THE SOMA HOUSE APPROACH</div><h2>Good care begins with listening.</h2><p className="muted">Before any treatment, we take a moment to understand what you need. Your comfort, preferences and boundaries guide the experience from start to finish.</p><Link href="/about.html" className="btn">Get to know us <span>↗</span></Link></div>
      </div></section>

      <section className="section spa-long-section"><div className="wrap">
        <div className="section-head"><div><div className="eyebrow">A MOMENT FOR YOURSELF</div><h2>Small rituals. Softer days.</h2><p className="muted">A little more care can change the feeling of an ordinary day.</p></div><Link href="/blog.html" className="arrow">READ THE WELLNESS JOURNAL ↗</Link></div>
        <div className="spa-ritual-grid"><article><span>01</span><h3>Arrive gently</h3><p>Give yourself a few minutes to settle in and leave the day at the door.</p></article><article><span>02</span><h3>Tell us what feels right</h3><p>Share preferences, sensitivities and the areas you would like us to focus on or avoid.</p></article><article><span>03</span><h3>Take the feeling with you</h3><p>Move back into your day slowly, with a little more space to breathe.</p></article></div>
      </div></section>

      <section className="section spa-visit-preview"><div className="wrap spa-visit-preview-layout">
        <div><div className="eyebrow">YOUR FIRST VISIT</div><h2>A few small details make the day easier.</h2><p className="muted">Once your appointment is confirmed, we’ll share the address and timing. Before the treatment, let your therapist know about pressure preferences, sensitivities or any areas you would like to avoid.</p><Link href="/location.html" className="text-link">Plan your visit →</Link></div>
        <div className="spa-visit-notes"><article><b>01</b><span>Confirm the details</span><p>Check the time, treatment and address before you set out.</p></article><article><b>02</b><span>Arrive as you are</span><p>Take a moment to settle in and ask any questions before you begin.</p></article><article><b>03</b><span>Speak up any time</span><p>You can request a change in pressure, focus or pace throughout.</p></article></div>
      </div></section>

      <section className="section spa-journal-section"><div className="wrap">
        <div className="section-head"><div><div className="eyebrow">THE SOMA HOUSE JOURNAL</div><h2>Gentle notes for everyday wellbeing.</h2><p className="muted">Ideas for slowing down, choosing a treatment and arriving with ease.</p></div><Link href="/blog.html" className="arrow">ALL JOURNAL NOTES ↗</Link></div>
        <div className="cards">{blogposts.map((post,index)=><Link className="tile spa-journal-card" href={`/blog/${post.slug}.html`} key={post.slug}><div className="spa-journal-art" aria-hidden="true"><Image src={journalImages[index].src} alt="" fill sizes="(max-width: 520px) 90vw, (max-width: 980px) 45vw, 30vw"/><span>0{index+1}</span><i>✳</i></div><div className="eyebrow">A NOTE ON WELLBEING</div><h2>{post.title}</h2><p className="muted">{journalDescriptions[index]}</p><span className="arrow">READ THE NOTE →</span></Link>)}</div>
      </div></section>

      <SiteLocations />
      <ReviewSection />

      <section className="editorial-band spa-booking-band"><div className="wrap editorial-inner"><div className="eyebrow">YOUR TIME, SET ASIDE</div><h2>Make room<br /><em>to exhale.</em></h2><p>Tell us what kind of pause you need. We’ll help you find a treatment and a time that works.</p><Link href="/contact-us.html" className="btn light-btn">Request an appointment ↗</Link></div></section>
    </>
  );
}
