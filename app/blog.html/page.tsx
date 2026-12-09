import Link from "next/link";
import { blogposts } from "@/lib/data";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({ title: "CamSession guide", description: "Guides to getting started, community care and creator safety on CamSession.", path: "/blog.html" });
const descriptions = ["A quick tour of rooms, creator previews and the CamSession community.", "Simple ways to make online rooms more welcoming for everyone.", "Practical privacy and safety principles for creators and viewers."];
export default function Page() { return <><section className="page-hero"><div className="wrap"><div className="eyebrow">THE CAMSESSION GUIDE</div><h1 className="page-title">Community, connection and care.</h1><p className="muted">Helpful notes for exploring video communities and building a better online experience.</p></div></section><section className="page-content wrap"><div className="cards">{blogposts.map((post,index)=><Link className="tile" href={`/blog/${post.slug}.html`} key={post.slug}><div className="eyebrow">GUIDE · {String(index+1).padStart(2,"0")}</div><h3>{post.title}</h3><p>{descriptions[index]}</p><span className="arrow">READ GUIDE →</span></Link>)}</div></section></>; }
