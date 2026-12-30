import React from "react";
import { Instagram, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { fullAddress, mapsUrl, site, travelText } from "@/data/site";
import { services } from "@/data/services";

const explore = [
  { label: "Work", to: "/#portfolio" },
  { label: "Films", to: "/#films" },
  { label: "About", to: "/#about" },
  { label: "Pricing", to: "/#pricing" },
  { label: "Planner", to: "/#planner" },
  { label: "FAQ", to: "/#faq" },
  { label: "Contact", to: "#contact" },
];

const heading = "font-display text-xl";
const link =
  "inline-block py-1 text-[var(--gf-text-soft)] hover:text-[var(--gf-accent-text)] text-sm transition-colors";
const social =
  "w-11 h-11 flex items-center justify-center border border-[var(--gf-border)] hover:bg-[var(--gf-accent-deep)] hover:border-[var(--gf-accent-deep)] transition-colors";

export default function Footer() {
  return (
    <footer
      data-testid="footer"
      className="on-dark bg-black text-[var(--gf-text)] pt-16 md:pt-20 pb-28 lg:pb-10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-12">
        <div className="col-span-2 md:col-span-12 lg:col-span-3">
          <Link to="/" className="inline-flex items-baseline gap-2 font-display text-3xl">
            Gera <span className="italic text-[var(--gf-accent)]">Films</span>
          </Link>
          <p className="mt-5 text-[var(--gf-text-soft)] max-w-sm leading-relaxed">
            {site.name}, also known as {site.alsoKnownAs}, is a wedding
            photography, films, reels and bridal make-up studio in Ladwa,
            Kurukshetra. Shooting love stories since {site.founded}.
          </p>
          <div className="flex items-center gap-3 mt-6">
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Gera Films on Instagram"
              data-testid="footer-instagram"
              className={social}
            >
              <Instagram size={16} />
            </a>
            <a
              href={site.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="Gera Films on YouTube"
              data-testid="footer-youtube"
              className={social}
            >
              <Youtube size={16} />
            </a>
          </div>
        </div>

        <nav aria-label="Services" className="md:col-span-4 lg:col-span-3">
          <h2 className={heading}>Services</h2>
          <ul className="mt-4 space-y-1">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={`/service/${s.id}`} className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Explore" className="md:col-span-3 lg:col-span-2">
          <h2 className={heading}>Explore</h2>
          <ul className="mt-4 space-y-1">
            {explore.map((l) => (
              <li key={l.label}>
                <Link
                  to={l.to}
                  data-testid={`footer-link-${l.label.toLowerCase()}`}
                  className={link}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-5 lg:col-span-4">
          <h2 className={heading}>Studio</h2>
          <address className="mt-4 space-y-2 not-italic">
            <a href={`tel:${site.phone}`} className={`${link} !flex items-start gap-3`}>
              <Phone size={14} className="mt-1 flex-shrink-0" /> {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`} className={`${link} !flex items-start gap-3 break-all`}>
              <Mail size={14} className="mt-1 flex-shrink-0" /> {site.email}
            </a>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className={`${link} !flex items-start gap-3`}
            >
              <MapPin size={14} className="mt-1 flex-shrink-0" /> {fullAddress}
            </a>
          </address>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-14">
        <div className="pt-6 border-t border-[var(--gf-border)] flex flex-col gap-3 text-sm text-[var(--gf-text-soft)]">
          <p>
            Serving {site.areas.join(", ")} and nearby towns. We also travel to{" "}
            {travelText}.
          </p>
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <Link
            to="/privacy"
            data-testid="footer-privacy"
            className="self-start py-1 underline underline-offset-4 hover:text-[var(--gf-accent-text)] transition-colors"
          >
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
