import Link from "next/link";
export default function Footer() {
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div><div className="footer-brand">CamSession</div><p>Find your people, join a room and share a moment. CamSession brings creators and communities together around live video.</p><p>For adults 18+. Be kind, respect boundaries and protect your privacy.</p></div>
      <div><b>Explore</b><Link href="/creators.html">Discover creators</Link><Link href="/Category.html">Browse rooms</Link><Link href="/location.html">Creator community</Link><Link href="/gallery.html">Gallery</Link><Link href="/videos.html">Video library</Link></div>
      <div><b>Community</b><Link href="/blog.html">Guides</Link><Link href="/faq.html">FAQ</Link><Link href="/price.html">How it works</Link><Link href="/contact-us.html">Contact</Link><Link href="/about.html">About CamSession</Link></div>
      <div><b>Policies</b><Link href="/privacy.html">Privacy</Link><Link href="/terms.html">Terms</Link></div>
    </div>
    <div className="copyright">© {new Date().getFullYear()} CamSession. Live rooms are delivered through LiveKit. No accounts or payments are currently available.</div>
  </div></footer>;
}
