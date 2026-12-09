"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Creator } from "@/lib/data";

export default function ProfileGrid({ items }: { items: Creator[] }) {
  const [query, setQuery] = useState("");
  const [room, setRoom] = useState("All rooms");
  const [liveSlugs, setLiveSlugs] = useState<Set<string>>(new Set());
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const response = await fetch("/api/livekit/rooms", { cache: "no-store" });
        if (!response.ok) return;
        const payload = await response.json() as { rooms?: Array<{ slug: string }> };
        if (active) setLiveSlugs(new Set(payload.rooms?.map((item) => item.slug) ?? []));
      } catch { /* Keep discovery available if live status cannot be reached. */ }
    };
    void refresh();
    const timer = window.setInterval(() => void refresh(), 20_000);
    return () => { active = false; window.clearInterval(timer); };
  }, []);
  const rooms = useMemo(() => ["All rooms", ...Array.from(new Set(items.map((item) => item.room))).sort()], [items]);
  const shown = useMemo(() => items.filter((item) => `${item.name} ${item.room} ${item.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase()) && (room === "All rooms" || item.room === room)), [items, query, room]);
  return <>
    <div className="directory-tools"><label className="search-field"><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search creators, rooms or interests" aria-label="Search creators"/></label><select value={room} onChange={(event) => setRoom(event.target.value)} aria-label="Filter by room">{rooms.map((item) => <option key={item}>{item}</option>)}</select></div>
    <div className="result-count">{shown.length} creators · {liveSlugs.size} live now</div>
    {shown.length ? <div className="profile-grid">{shown.map((creator, index) => <article className="profile-card creator-card" key={creator.slug}>
      <Link href={`/profile/${creator.slug}.html`} className="profile-card-main"><div className={`profile-photo photo-${index % 6}`}><Image src={creator.image} alt={`${creator.name}, CamSession creator`} fill sizes="(max-width: 700px) 100vw, 33vw"/><small>{liveSlugs.has(creator.slug) ? "LIVE ROOM" : "CREATOR ROOM"}</small><span className={`creator-status${liveSlugs.has(creator.slug) ? " creator-status-live" : ""}`}>● {liveSlugs.has(creator.slug) ? "LIVE NOW" : "OFFLINE"}</span></div>
      <div className="profile-card-body"><div className="profile-card-top"><h3>{creator.name}</h3><span>{creator.room}</span></div><p>{creator.tags.slice(0, 3).join(" · ")}</p><span className="profile-link">{liveSlugs.has(creator.slug) ? "Watch live ↗" : "Visit room ↗"}</span></div></Link>
    </article>)}</div> : <div className="panel empty-state">No creators match that search. Try another room or interest.</div>}
    <p className="notice">Creator room availability updates automatically. A room shows as live while its broadcast is connected.</p>
  </>;
}
