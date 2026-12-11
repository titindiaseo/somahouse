import type { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({ title: "Our approach", description: "Get to know the Soma House Spa approach to thoughtful, comfort-first care.", path: "/about.html" });

export default function Page() {
  return <>
    <section className="page-hero"><div className="wrap"><div className="eyebrow">ABOUT SOMA HOUSE</div><h1 className="page-title">A little more room to feel like yourself.</h1><p className="muted">A spa visit should feel considered, unhurried and yours from the moment you arrive.</p></div></section>
    <section className="page-content wrap article-content"><p className="article-lead">Soma House is built around a simple idea: care feels better when it begins with listening. We make space for you to slow down and choose what feels comfortable.</p>
      <section><div className="eyebrow">01 / LISTEN FIRST</div><h2>Your needs set the pace.</h2><p className="muted">Before a treatment, we invite you to share what you are looking for, the pressure you prefer and any areas you would like us to avoid. You can ask a question, request an adjustment or pause at any time.</p></section>
      <section><div className="eyebrow">02 / THOUGHTFUL RITUALS</div><h2>Simple, considered care.</h2><p className="muted">Our treatment menu brings together massage, facial and body rituals. Each description is a starting point; your comfort and preferences guide the session.</p></section>
      <section><div className="eyebrow">03 / A GENTLER PACE</div><h2>Wellbeing without pressure.</h2><p className="muted">There is no perfect routine and no need to perform relaxation. Come as you are, take the time you need and leave the rest for later.</p></section>
      <section><div className="eyebrow">04 / YOUR COMFORT</div><h2>Small adjustments matter.</h2><p className="muted">A different pressure, a quieter room, an extra moment before you begin: tell us what would help you settle in. You can change your mind as the treatment goes on.</p></section>
      <section><div className="eyebrow">05 / CLEAR EXPECTATIONS</div><h2>Know what you are choosing.</h2><p className="muted">Our treatment pages describe the style and session length so you can compare options before enquiring. We will confirm availability, current rates and appointment details with you directly.</p></section>
      <section><div className="eyebrow">06 / A SOFTER RETURN</div><h2>Take your time afterward.</h2><p className="muted">There is no need to rush straight back into the day. Give yourself a few quiet minutes to get ready and let us know if you have any questions before you leave.</p></section>
      <section className="spa-about-note"><div className="eyebrow">OUR PROMISE</div><h2>Respectful care, with room to speak up.</h2><p className="muted">Your boundaries matter before, during and after any treatment. If something does not feel right, tell us and we will pause to listen.</p></section>
      <div className="article-bottom"><Link href="/treatments.html" className="btn">Explore treatments <span>↗</span></Link></div>
    </section>
  </>;
}
