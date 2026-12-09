import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/data";

type CategoryCardProps = {
  category: Category;
  index: number;
  description?: string;
};

export default function CategoryCard({
  category,
  index,
  description,
}: CategoryCardProps) {
  return (
    <Link className="category-card" href={`/Category/${category.slug}.html`}>
      <span className="category-card-image category-card-image--waist">
        <Image
          src={category.image}
          alt={`Illustrative sample image for ${category.title}`}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
      </span>
      <div className="category-card-content">
        <span className="category-number">{String(index + 1).padStart(2, "0")}</span>
        <div className="category-card-copy">
          <h3 className="category-card-title">{category.title}</h3>
          <p className="category-card-description">
            {description ?? `Find creators and conversations in ${category.title.toLowerCase()}.`}
          </p>
        </div>
        <span className="category-arrow" aria-hidden="true">↗</span>
      </div>
    </Link>
  );
}
