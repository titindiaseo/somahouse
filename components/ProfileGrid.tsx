"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ContactActions } from "@/components/ContactActions";
import type { Profile } from "@/lib/data";

export default function ProfileGrid({ items }: { items: Profile[] }) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("All areas");
  const [sort, setSort] = useState("Featured");
  const areas = useMemo(
    () => ["All areas", ...Array.from(new Set(items.map((profile) => profile.area))).sort()],
    [items],
  );
  const shown = useMemo(
    () => items
      .filter((profile) =>
        `${profile.name} ${profile.area} ${profile.City} ${profile.languages.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      )
      .filter((profile) => area === "All areas" || profile.area === area)
      .sort((a, b) => sort === "Name A–Z"
        ? a.name.localeCompare(b.name)
        : sort === "Age: low to high"
          ? a.age - b.age
          : 0),
    [items, query, area, sort],
  );

  return (
    <>
      <div className="directory-tools">
        <label className="search-field">
          <span>⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search profiles or locations"
            aria-label="Search profiles"
          />
        </label>
        <select value={area} onChange={(event) => setArea(event.target.value)} aria-label="Filter by area">
          {areas.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort profiles">
          <option>Featured</option>
          <option>Name A–Z</option>
          <option>Age: low to high</option>
        </select>
      </div>
      <div className="result-count">Showing {shown.length} of {items.length} profiles</div>
      {shown.length ? (
        <div className="profile-grid">
          {shown.map((profile, index) => (
            <article className="profile-card" key={profile.slug}>
              <Link href={`/profile/${profile.slug}.html`} className="profile-card-main">
                <div className={`profile-photo photo-${index % 6}`}>
                  <Image
                    src={profile.image}
                    alt={`Illustrative sample image, not verified as ${profile.name}`}
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                  />
                </div>
                <div className="profile-card-body">
                  <div className="profile-card-top"><h3>{profile.name}</h3><span>{profile.age} yrs</span></div>
                  <p>{profile.area} · {profile.City}</p>
                  <div className="profile-tags">
                    {profile.languages.slice(0, 2).map((language) => <span key={language}>{language}</span>)}
                  </div>
                  <span className="profile-link">View profile ↗</span>
                </div>
              </Link>
              <ContactActions
                phone={profile.Phone}
                whatsapp={profile.WhatsApp}
                name={profile.name}
                demo={profile.ContactDemo}
                showDemoNote={false}
              />
            </article>
          ))}
        </div>
      ) : (
        <div className="panel empty-state">No profiles match your search. Try another name or area.</div>
      )}
    </>
  );
}
