import React from "react";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { site, whatsappUrl } from "@/data/site";

const item = "flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-normal";

export default function FloatingCTA() {
  return (
    <>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        data-testid="floating-whatsapp"
        aria-label="Chat on WhatsApp"
        className="hidden lg:flex fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-[#0d0d0d] items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300"
      >
        <MessageCircle size={22} />
      </a>

      {/* Phones and tablets: call, WhatsApp and enquiry always within thumb reach */}
      <nav
        aria-label="Quick contact"
        data-testid="mobile-contact-bar"
        className="on-dark lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 bg-[var(--gf-surface)] text-[var(--gf-text)] border-t border-[var(--gf-border)] pb-[env(safe-area-inset-bottom)]"
      >
        <a href={`tel:${site.phone}`} className={item}>
          <Phone size={18} /> Call
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className={`${item} bg-[#25D366] text-[#0d0d0d]`}
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
        <Link to="#contact" className={item}>
          <CalendarCheck size={18} /> Book
        </Link>
      </nav>
    </>
  );
}
