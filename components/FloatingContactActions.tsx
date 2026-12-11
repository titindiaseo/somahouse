import { phoneNumber, whatsAppNumber } from "@/lib/data";

export default function FloatingContactActions() {
  const callHref = phoneNumber ? `tel:${phoneNumber.replace(/[^\d+]/g, "")}` : "";
  const whatsAppHref = whatsAppNumber ? `https://wa.me/${whatsAppNumber}` : "";

  if (!callHref && !whatsAppHref) return null;

  return <nav className="floating-contact-actions" aria-label="Contact Soma House Spa">
    {whatsAppHref && <a className="floating-contact-button floating-whatsapp" href={whatsAppHref} target="_blank" rel="noreferrer noopener" aria-label="Chat with Soma House Spa on WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.4l1.3-4.9a8.4 8.4 0 1 1 16.2-3.8Z"/><path d="M8.4 8.1c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.3 1.6 2.2 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.3.6-.1.5-.4 1.1-.9 1.4-.5.4-1.1.5-1.8.3-1-.2-2.2-.8-3.5-1.9-1.1-.9-1.9-2.1-2.2-3.2-.3-1-.1-1.9.6-2.6Z"/></svg>
    </a>}
    {callHref && <a className="floating-contact-button floating-call" href={callHref} aria-label={`Call Soma House Spa at ${phoneNumber}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.8 9.5 7c.4.5.4 1.1 0 1.6l-1.3 1.5a14 14 0 0 0 5.7 5.7l1.5-1.3c.5-.4 1.1-.4 1.6 0l3.2 2.5c.5.4.6 1 .3 1.6l-1 1.7c-.4.6-1 1-1.7 1C10 21.1 2.9 14 2.7 6.2c0-.7.4-1.3 1-1.7l1.7-1c.6-.3 1.2-.2 1.6.3Z"/></svg>
    </a>}
  </nav>;
}
