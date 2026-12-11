import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/data";
import { spaPhotos } from "@/lib/data";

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
    <Link className="category-card" href={`/treatments/${category.slug}.html`}>
      <span className="category-card-image">
        <Image src={spaPhotos[index % spaPhotos.length].src} alt={spaPhotos[index % spaPhotos.length].alt} fill sizes="(max-width: 760px) 90vw, 25vw" />
        <span className="category-stamp" aria-hidden="true">✳</span>
        <span className="category-duration">{category.duration}</span>
      </span>
      <div className="category-card-content">
        <span className="category-number">{String(index + 1).padStart(2, "0")}</span>
        <div className="category-card-copy">
          <h3 className="category-card-title">{category.title}</h3>
          <p className="category-card-description">
            {description ?? `${category.bestFor}. ${category.duration}.`}
          </p>
        </div>
        <span className="category-arrow" aria-hidden="true">↗</span>
      </div>
    </Link>
  );
}
