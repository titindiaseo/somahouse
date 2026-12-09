const faqs = [
  { question: "How do I know whether a creator is live?", answer: "The creator directory and profile room show live status when a broadcast is connected. Availability refreshes automatically." },
  { question: "How do creators start a broadcast?", answer: "Enter the private creator key configured for that profile, allow camera and microphone access, then start the broadcast. The key must be provided by the CamSession operator." },
  { question: "Can I chat with a creator?", answer: "Room chat is available to people connected to that live room. Messages are sent through LiveKit and are not stored by this app." },
  { question: "Do I need an account?", answer: "This version has no visitor accounts. Creator access is controlled by a private room key configured by the site operator." },
  { question: "Are payments or tips available?", answer: "No. Paid sessions, subscriptions, tips and payment processing are not part of this version." },
  { question: "What if a room does not load?", answer: "The site operator must configure the LiveKit Cloud URL, API key and secret. Your browser also needs permission to use the camera and microphone when you broadcast." },
  { question: "Who can use CamSession?", answer: "CamSession is intended for adults aged 18 and over. Do not use the service if you are under 18." },
  { question: "How should I respect privacy?", answer: "Ask before sharing personal information. Do not record, capture or redistribute a session without everyone’s permission." },
];
export { faqs };
function FaqItem({ item, index }: { item: (typeof faqs)[number]; index: number }) { return <details className="site-faq-item"><summary><span className="site-faq-number">{String(index + 1).padStart(2, "0")}</span><span className="site-faq-question">{item.question}</span><span className="site-faq-icon">+</span></summary><p>{item.answer}</p></details>; }
export default function SiteFaq() { return <section className="site-faq-section" aria-labelledby="site-faq-title"><div className="wrap"><div className="site-faq-heading"><div><div className="eyebrow">HELP & COMMUNITY</div><h2 id="site-faq-title">Frequently asked questions<span>.</span></h2><p>What to expect from CamSession rooms and creator sessions.</p></div></div><div className="site-faq-columns"><div className="site-faq-column">{faqs.slice(0, 4).map((item, index) => <FaqItem key={item.question} item={item} index={index}/>)}</div><div className="site-faq-column">{faqs.slice(4).map((item, index) => <FaqItem key={item.question} item={item} index={index + 4}/>)}</div></div></div></section>; }
