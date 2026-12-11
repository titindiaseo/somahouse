import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogposts, siteName, siteUrl } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

const articles: Record<string, { intro: string; sections: { heading: string; body: string }[] }> = {
  "slow-down-ritual": {
    intro: "Rest does not need to be earned. A small pause can be a useful way to notice what you need and give yourself a little breathing room.",
    sections: [
      { heading: "Start with one quiet minute", body: "Set your phone aside, soften your shoulders and take a few slow breaths. Keep it simple and let the pause be enough." },
      { heading: "Choose a ritual you can return to", body: "A warm shower, a gentle stretch or a cup of tea can become a familiar cue to shift out of hurry. Pick what feels kind, not what feels like another task." },
      { heading: "Let care be personal", body: "There is no one right way to unwind. Notice what helps you feel comfortable and make room for more of it when you can." },
    ],
  },
  "choosing-a-massage": {
    intro: "Massage styles can feel quite different. The best starting point is how you would like the treatment to feel, how much time you have and what your body is comfortable with.",
    sections: [
      { heading: "For a gentle reset", body: "A Swedish or aromatherapy massage uses flowing, generally lighter techniques and can be a relaxing first choice." },
      { heading: "For focused muscle work", body: "Deep tissue massage uses slower, firmer pressure. Tell your therapist what feels comfortable; massage should not be painful." },
      { heading: "Keep the conversation open", body: "Share your preferences and any health considerations before the session. You can ask for a change in pressure, a different focus or a pause at any time." },
    ],
  },
  "first-spa-visit": {
    intro: "Your first spa visit can be straightforward. A little preparation helps you arrive comfortably and spend less time wondering what to expect.",
    sections: [
      { heading: "Before you arrive", body: "Confirm the appointment time and location with the spa. Let the team know about allergies, sensitivities, injuries or other considerations that could affect your treatment." },
      { heading: "At the spa", body: "Your therapist should explain the treatment, check your preferences and give you a chance to ask questions. You decide what feels comfortable." },
      { heading: "After your treatment", body: "Take your time getting up and let the spa team know how you feel. Follow any aftercare guidance they give you, and ask if anything is unclear." },
    ],
  },
};

export function generateStaticParams() {
  return blogposts.map((post) => ({ slug: `${post.slug}.html` }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogposts.find((item) => item.slug === slug.replace(/\.html$/, ""));
  if (!post) return { title: "Wellness journal", robots: { index: false, follow: false } };
  return createPageMetadata({ title: post.title, description: `A Soma House note: ${post.title.toLowerCase()}.`, path: `/blog/${post.slug}.html` });
}

export default async function JournalEntry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cleanSlug = slug.replace(/\.html$/, "");
  const post = blogposts.find((item) => item.slug === cleanSlug);
  const article = articles[cleanSlug];
  if (!post || !article) notFound();
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: article.intro,
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}.html`,
    url: `${siteUrl}/blog/${post.slug}.html`,
    publisher: { "@type": "Organization", name: siteName, url: siteUrl },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    <section className="page-hero"><div className="wrap"><div className="eyebrow"><Link href="/blog.html">THE JOURNAL</Link> / SOMA HOUSE</div><h1 className="page-title">{post.title}</h1><p className="muted">A gentle note from Soma House Spa.</p></div></section>
    <article className="page-content wrap article-content"><p className="article-lead">{article.intro}</p>{article.sections.map((section, index) => <section key={section.heading}><div className="eyebrow">{String(index + 1).padStart(2, "0")} / A GENTLER PACE</div><h2>{section.heading}</h2><p className="muted">{section.body}</p></section>)}<div className="article-bottom"><Link className="btn alt" href="/blog.html">← All journal notes</Link></div></article>
  </>;
}
