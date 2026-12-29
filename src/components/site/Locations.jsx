import React from "react";
import { MessageCircle } from "lucide-react";
import { joinNames, site, whatsappUrl } from "@/data/site";

export default function Locations() {
  return (
    <section
      id="locations"
      data-testid="locations-section"
      className="pt-20 md:pt-28 bg-[var(--gf-bg)] text-[var(--gf-text)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10 lg:gap-20">
        <div className="lg:col-span-5">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Where we <em className="italic text-[var(--gf-accent)]">shoot</em>
          </h2>
          <p className="mt-6 max-w-md text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed">
            Our studio is in {site.address.city}, and we travel to your venue.
            The quote depends on your location, so send us the city and your
            dates.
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

        <div className="lg:col-span-7">
          <h3 className="text-[var(--gf-text-soft)]">We travel to</h3>
          <ul className="mt-3 grid sm:grid-cols-2 gap-x-8 border-t border-[var(--gf-border)]">
            {site.travelAreas.map(({ name }) => (
              <li
                key={name}
                className="py-4 md:py-5 border-b border-[var(--gf-border)] font-display text-3xl md:text-4xl leading-tight"
              >
                {name}
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-[var(--gf-text-soft)]">Near our studio</h3>
          <p className="mt-2 text-base md:text-lg leading-relaxed">{joinNames(site.areas)}</p>
        </div>
      </div>
    </section>
  );
}
