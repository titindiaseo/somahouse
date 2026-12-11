import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { blogposts, spaPhotos } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Wellness journal",
  description:
    "Simple ideas for slower days, thoughtful self-care and your first visit to Soma House Spa.",
  path: "/blog.html",
});
const descriptions = [
  "Small ways to build a gentler pause into a full day.",
  "A simple guide to massage styles, pressure and choosing what feels right.",
  "What to expect, what to share and how to arrive feeling prepared.",
];
const journalImages = [spaPhotos[7], spaPhotos[2], spaPhotos[4]];

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">THE SOMA HOUSE JOURNAL</div>
          <h1 className="page-title">Notes for a softer day.</h1>
          <p className="muted">
            Grounded thoughts on rest, small rituals and making time to care for
            yourself.
          </p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="cards">
          {blogposts.map((post, index) => (
            <Link
              className="tile spa-journal-card"
              href={`/blog/${post.slug}.html`}
              key={post.slug}
            >
              <div className="spa-journal-art" aria-hidden="true">
                <Image
                  src={journalImages[index].src}
                  alt=""
                  fill
                  sizes="(max-width: 520px) 90vw, (max-width: 980px) 45vw, 30vw"
                />
                <span>0{index + 1}</span>
                <i>✳</i>
              </div>
              <div className="eyebrow">A NOTE ON WELLBEING</div>
              <h2>{post.title}</h2>
              <p className="muted">{descriptions[index]}</p>
              <span className="arrow">READ THE NOTE →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
