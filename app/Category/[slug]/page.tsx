import Link from "next/link";
import { categories, profiles } from "@/lib/data";
import { notFound } from "next/navigation";
import ProfileGrid from "@/components/ProfileGrid";
import { createPageMetadata } from "@/lib/seo";
export function generateStaticParams() {
  return categories.map((item) => ({ slug: `${item.slug}.html` }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = categories.find(
    (item) => item.slug === slug.replace(/\.html$/, ""),
  );
  if (!room) return { title: "Room", robots: { index: false, follow: false } };
  return createPageMetadata({
    title: room.title,
    description: `${room.description} Explore CamSession creator rooms.`,
    path: `/Category/${room.slug}.html`,
    image: room.image,
  });
}
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = categories.find(
    (item) => item.slug === slug.replace(/\.html$/, ""),
  );
  if (!room) notFound();
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">
            <Link href="/Category.html">ROOMS</Link> / CAMSESSION
          </div>
          <h1 className="page-title">{room.title}</h1>
          <p className="muted">{room.description}</p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">CREATOR ROOMS</div>
            <h2>Find your next conversation</h2>
          </div>
          <Link href="/Category.html" className="arrow">
            ALL ROOMS ↗
          </Link>
        </div>
        <ProfileGrid
          items={profiles.filter((creator) => creator.room === room.title)}
        />
      </section>
    </>
  );
}
