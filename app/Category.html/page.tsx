import { categories } from "@/lib/data";
import CategoryCard from "@/components/CategoryCard";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({
  title: "Browse rooms",
  description: "Choose a CamSession room by interest, mood or community.",
  path: "/Category.html",
});
export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">FIND YOUR VIBE</div>
          <h1 className="page-title">Browse rooms</h1>
          <p className="muted">
            From easy conversation to music and gaming, find a room that feels
            right.
          </p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="category-grid">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.slug}
              category={category}
              index={index}
              description={category.description}
            />
          ))}
        </div>
      </section>
    </>
  );
}
