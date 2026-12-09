import type { Metadata } from "next";
import { profiles } from "@/lib/data";
import ProfileGrid from "@/components/ProfileGrid";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Discover creators",
  description:
    "Explore creator rooms, browse interests and find a CamSession live session that fits your mood.",
  path: "/creators.html",
});
export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">DISCOVER CAMSESSION</div>
          <h1 className="page-title">Meet the creators</h1>
          <p className="muted">
            Search creators by name, interest or room. Live availability appears
            as creators connect.
          </p>
        </div>
      </section>
      <section className="page-content wrap">
        <ProfileGrid items={profiles} />
      </section>
    </>
  );
}
