import React from "react";
import { MessageCircle } from "lucide-react";
import { joinNames, site, travelText, whatsappUrl } from "@/data/site";

const places = [
  { title: "Near our studio", text: joinNames(site.areas) },
  { title: "Outstation functions", text: travelText },
  { title: "Any other city", text: "Send us the city and dates, and we will check for you." },
];

export default function Locations() {
  return (
    <section
      id="locations"
      data-testid="locations-section"
      className="gf-section bg-[var(--gf-surface)] text-[var(--gf-text)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10 lg:gap-20">
        <div className="lg:col-span-5">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Where we <em className="italic text-[var(--gf-accent)]">shoot</em>
          </h2>
          <p className="mt-6 max-w-md text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed">
            Our studio is in {site.address.city}, and our team comes to your
            venue. The quote depends on the location.
          </p>
          <a
            href={whatsappUrl("Hi Gera Films! My function is in (city) on (date). Please share a quote.")}
            target="_blank"
            rel="noreferrer"
            data-testid="locations-whatsapp"
            className="gf-btn-secondary mt-8"
          >
            <MessageCircle size={14} aria-hidden="true" /> Ask for your city
          </a>
        </div>

        <dl className="lg:col-span-7 border-y border-[var(--gf-border)] divide-y divide-[var(--gf-border)]">
          {places.map(({ title, text }) => (
            <div key={title} className="py-6 md:py-7 grid sm:grid-cols-[13rem_1fr] gap-2 sm:gap-8">
              <dt className="font-display text-2xl leading-tight">{title}</dt>
              <dd className="text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
