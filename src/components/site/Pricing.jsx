import React from "react";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const packages = [
  {
    name: "The Intimate",
    tagline: "Roka · Birthday · Small Function",
    price: "₹35,000",
    includes: [
      "1 Photographer · 4 hours",
      "200+ edited photographs",
      "30-second highlight reel",
      "Online private gallery",
    ],
  },
  {
    name: "The Signature",
    featured: true,
    tagline: "Wedding · Pre-Wedding",
    price: "₹1,20,000",
    includes: [
      "2 Photographers + 1 Cinematographer",
      "Full-day coverage",
      "500+ edited photographs",
      "3–5 min cinematic film",
      "Private hand-bound album (60 pgs)",
    ],
  },
  {
    name: "The Odyssey",
    tagline: "Destination · Multi-day",
    price: "₹2,85,000",
    includes: [
      "4-person crew + drone pilot",
      "Up to 3 days coverage",
      "800+ edited photographs",
      "7–10 min feature film + teaser",
      "Two premium albums + USB keepsake",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="py-20 md:py-28 bg-[var(--gf-surface)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-[var(--gf-text)] leading-[1.05]">
            Thoughtful <em className="italic text-[var(--gf-accent)]">packages</em>
          </h2>
          <p className="text-[var(--gf-text-soft)] max-w-md">
            Starting points only. Every shoot is tailored around your days, your
            guest count and your story. For haldi, mehndi, reels or make-up, ask
            us for a custom quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 md:gap-6">
          {packages.map((p, i) => (
            <div
              key={p.name}
              data-testid={`pricing-card-${i}`}
              className={`p-7 md:p-10 flex flex-col text-[var(--gf-text)] ${
                p.featured
                  ? "on-dark bg-[var(--gf-accent-deep)]"
                  : "bg-[var(--gf-bg)] transition-colors duration-500"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-3xl md:text-4xl leading-none">{p.name}</h3>
                {p.featured && (
                  <span className="flex-shrink-0 px-3 py-1 text-xs font-normal bg-[var(--gf-text)] text-[var(--gf-accent-deep)]">
                    Most chosen
                  </span>
                )}
              </div>
              <p className="text-sm mt-3 text-[var(--gf-text-soft)]">{p.tagline}</p>
              <p className="mt-8 flex items-baseline gap-2">
                <span className="font-display text-4xl md:text-5xl">{p.price}</span>
                <span className="text-sm text-[var(--gf-text-soft)]">onwards</span>
              </p>
              <ul className="mt-8 space-y-3 flex-1">
                {p.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-base">
                    <Check
                      size={16}
                      aria-hidden="true"
                      className="mt-1 flex-shrink-0 text-[var(--gf-accent-text)]"
                    />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="#contact"
                aria-label={`Enquire about ${p.name}`}
                data-testid={`pricing-cta-${i}`}
                className={`mt-10 ${p.featured ? "gf-btn-primary" : "gf-btn-secondary"}`}
              >
                Enquire
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
