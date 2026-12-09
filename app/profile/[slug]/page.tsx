import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profiles } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";
import LiveRoom from "@/components/LiveRoom";
export function generateStaticParams() {
  return profiles.map((profile) => ({ slug: `${profile.slug}.html` }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const creator = profiles.find(
    (item) => item.slug === slug.replace(/\.html$/, ""),
  );
  if (!creator)
    return { title: "Creator room", robots: { index: false, follow: false } };
  return createPageMetadata({
    title: `${creator.name} · ${creator.room}`,
    description: `Join ${creator.name}'s CamSession ${creator.room.toLowerCase()} and discover their interests.`,
    path: `/profile/${creator.slug}.html`,
    image: creator.image,
  });
}
export default async function CreatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const creator = profiles.find(
    (item) => item.slug === slug.replace(/\.html$/, ""),
  );
  if (!creator) notFound();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">
            <Link href="/creators.html">CREATORS</Link> / LIVE ROOM
          </div>
          <h1 className="page-title">{creator.name}</h1>
          <p className="muted">{creator.room} · CamSession creator room</p>
        </div>
      </section>
      <section className="page-content wrap">
        <LiveRoom slug={creator.slug} name={creator.name} />
        <div className="profile-detail creator-detail">
          <div>
            <div className="profile-detail-art">
              <Image
                src={creator.image}
                alt={`${creator.name}, CamSession creator`}
                fill
                priority
                sizes="(max-width: 700px) 100vw, 60vw"
              />
              <span className="creator-preview-badge">CREATOR</span>
            </div>
            <div className="detail-intro">
              <div className="eyebrow">MEET THE CREATOR</div>
              <h2>{creator.name}</h2>
              <p className="muted">
                Join {creator.name} for a {creator.room.toLowerCase()} and meet
                the community.
              </p>
              <div className="profile-tags">
                {creator.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
          <aside className="panel">
            <div className="eyebrow">ROOM DETAILS</div>
            <dl className="details-list">
              <div>
                <dt>Room</dt>
                <dd>{creator.room}</dd>
              </div>
              <div>
                <dt>Room status</dt>
                <dd>See live availability above</dd>
              </div>
              <div>
                <dt>Interests</dt>
                <dd>{creator.tags.join(", ")}</dd>
              </div>
            </dl>
            <p className="muted">
              Follow the room rules and respect everyone&apos;s privacy.
            </p>
          </aside>
        </div>
        <div className="article-bottom">
          <Link className="btn alt" href="/creators.html">
            ← Discover creators
          </Link>
        </div>
      </section>
    </>
  );
}
