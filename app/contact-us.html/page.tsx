import { contactEmail } from "@/lib/data";
import type { Metadata } from "next";
import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({ title: "Book a treatment", description: "Contact Soma House Spa to ask about treatments, availability and appointments.", path: "/contact-us.html" });

export default function Page() {
  const subject = encodeURIComponent("Soma House Spa appointment request");
  const body = encodeURIComponent("Hello Soma House,\n\nI’d like to ask about booking a treatment.\n\nTreatment of interest:\nPreferred day and time:\nPreferred contact method:\n\nThank you.");
  return <>
    <section className="page-hero"><div className="wrap"><div className="eyebrow">MAKE A LITTLE SPACE</div><h1 className="page-title">Let’s plan your pause.</h1><p className="muted">Tell us what you have in mind and we’ll help with treatments, current rates and availability.</p></div></section>
    <section className="page-content wrap spa-contact-layout"><div><div className="eyebrow">APPOINTMENT ENQUIRIES</div><h2>What would feel good today?</h2><p className="muted">You can ask about a particular treatment, session length, current availability or anything that would help you feel at ease before your visit.</p>{contactEmail ? <a className="btn" href={`mailto:${contactEmail}?subject=${subject}&body=${body}`}>Email an appointment request <span>↗</span></a> : <div className="notice"><strong>Online booking is not available just yet.</strong><p>Please check back for appointment contact details, or ask us in person.</p></div>}</div>
      <aside className="panel"><div className="eyebrow">BEFORE YOU VISIT</div><h3>A few helpful details</h3><ul><li>Tell us about allergies, sensitivities or health considerations before your treatment.</li><li>Let us know what pressure and focus you prefer.</li><li>We’ll confirm the address, appointment time and current rate directly with you.</li></ul><p className="muted">Need help choosing? <Link href="/treatments.html" className="text-link">Browse the treatment menu →</Link></p></aside>
    </section>
    <section className="section soft-section"><div className="wrap"><div className="section-head"><div><div className="eyebrow">WHAT TO INCLUDE</div><h2>A few details help us help you.</h2><p className="muted">For an appointment enquiry, share only the details we need to follow up.</p></div></div><div className="spa-enquiry-grid"><article><span>01</span><h3>The treatment</h3><p>Tell us which service you are interested in, or describe the kind of pause you are looking for.</p></article><article><span>02</span><h3>Your timing</h3><p>Share a preferred day or time and whether you have flexibility.</p></article><article><span>03</span><h3>Contact preference</h3><p>Let us know how you would like us to reply. Keep sensitive health details for a direct conversation.</p></article></div></div></section>
    <section className="section"><div className="wrap spa-contact-note"><div><div className="eyebrow">A NOTE ON CARE</div><h2>Your comfort comes before the treatment.</h2><p className="muted">If you have a question about pressure, ingredients, access or a health consideration, ask before booking. Spa treatments are for relaxation and general wellbeing, not medical care.</p></div><Link className="text-link" href="/faq.html">Read spa FAQs →</Link></div></section>
  </>;
}
