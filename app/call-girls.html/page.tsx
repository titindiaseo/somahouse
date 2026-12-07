import { profiles } from "@/lib/data";
import ProfileGrid from "@/components/ProfileGrid";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "All fictional profile examples",
  description:
    "Browse and filter fictional profile examples in the Saumya Kapoor Bengaluru directory.",
  path: "/call-girls.html",
});
export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">PROFILES</div>
          <h1 className="page-title">Explore all profiles</h1>
          <p className="muted">
            Browse the sample profile and filter by name,
            location or language.
          </p>
        </div>
      </section>
      <section className="page-content wrap">
        <ProfileGrid items={profiles} />
      </section>
    </>
  );
}
