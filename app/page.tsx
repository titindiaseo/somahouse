import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { categories, profiles } from "@/lib/data";
import CategoryCard from "@/components/CategoryCard";
import ProfileGrid from "@/components/ProfileGrid";
import { createPageMetadata } from "@/lib/seo";
export const metadata: Metadata = createPageMetadata({ title: "Live rooms, real connection", description: "Discover creator rooms, find conversations and explore the CamSession video community.", path: "/" });
export default function Home() {
  return <>
    <section className="hero home-hero"><div className="wrap hero-layout"><div className="hero-copy">
      <div className="eyebrow"><i/>WELCOME TO CAMSESSION</div>
      <h1>Find your room.<br/><em>Feel the connection.</em></h1>
      <p>Meet creators, discover new interests and drop into a community that feels like you. Your next favorite conversation starts here.</p>
      <div className="hero-actions"><Link className="btn" href="/creators.html">Explore creators <span>↗</span></Link><Link className="text-link" href="/Category.html">Browse rooms →</Link></div>
      <div className="hero-proof"><span>✦ Creator-led rooms</span><span>✦ A welcoming community</span><span>✦ Privacy-aware by design</span></div>
    </div><div className="hero-art"><div className="hero-art-main"><div className="cam-orb"><span>●</span><b>LIVE<br/>TOGETHER</b></div><div className="art-bottom"><span>CAMSESSION</span><span>YOUR SPACE · YOUR PEOPLE</span></div></div><div className="floating-note"><b>Make yourself at home</b><span>Explore a room that fits your mood</span></div></div></div></section>
    <section className="stats-strip"><div className="wrap stats-row"><div><strong>{profiles.length}</strong><span>Creator rooms</span></div><div><strong>{categories.length}</strong><span>Room categories</span></div><div><strong>18+</strong><span>Adults only</span></div><div><strong>1</strong><span>Community</span></div></div></section>
    <section className="section"><div className="wrap"><div className="section-head"><div><div className="eyebrow">PICK YOUR VIBE</div><h2>There’s a room for that.</h2><p className="muted">Browse conversations, creativity, music and more.</p></div><Link href="/Category.html" className="arrow">ALL ROOMS ↗</Link></div><div className="category-grid">{categories.map((category,index)=><CategoryCard key={category.slug} category={category} index={index} description={category.description}/>)}</div></div></section>
    <section className="section soft-section"><div className="wrap"><div className="section-head"><div><div className="eyebrow">MEET THE CREATORS</div><h2>Find a familiar face—or a new favorite.</h2><p className="muted">Explore creator rooms and see who is live right now.</p></div><Link href="/creators.html" className="arrow">DISCOVER CREATORS ↗</Link></div><ProfileGrid items={profiles.slice(0,6)}/></div></section>
    <section className="section cam-session-feature"><div className="wrap cam-feature-layout"><div className="cam-feature-art"><Image src="/image/banners/_3.jpg" alt="CamSession community preview artwork" fill sizes="(max-width: 700px) 100vw, 50vw"/></div><div><div className="eyebrow">A BETTER WAY TO HANG OUT</div><h2>Bring your curiosity.<br/><em>Leave room for everyone.</em></h2><p className="muted">Find people who share your interests, enjoy a good conversation and help make every room welcoming. Respect, consent and creator control come first.</p><Link href="/about.html" className="btn">Our community values <span>↗</span></Link></div></div></section>
    <section className="editorial-band"><div className="wrap editorial-inner"><div className="eyebrow">THE CAMSESSION GUIDE</div><h2>Good rooms start<br/><em>with good people.</em></h2><p>Get to know the community, learn the basics and see how CamSession is building a welcoming video experience.</p><Link href="/blog.html" className="btn light-btn">Explore the guide ↗</Link></div></section>
    <section className="section"><div className="wrap trust-grid"><div><div className="eyebrow">OUR COMMUNITY</div><h2>Make every session a good one.</h2></div><div className="trust-item"><span>01</span><h3>Show up as yourself</h3><p>Join a conversation, share an interest and find your people.</p></div><div className="trust-item"><span>02</span><h3>Respect boundaries</h3><p>Ask first, be kind and honor each creator’s rules.</p></div><div className="trust-item"><span>03</span><h3>Keep it private</h3><p>Never record or share someone’s content without permission.</p></div></div></section>
    <section className="section preview-disclaimer"><div className="wrap"><div className="eyebrow">JOIN THE CONVERSATION</div><h2>Find a room that feels like yours.</h2><p className="muted">Creators can broadcast live with camera and microphone, while viewers can join the room and chat. The directory currently uses bundled sample creator profiles.</p><Link href="/creators.html" className="text-link">Find a creator room →</Link></div></section>
  </>;
}
