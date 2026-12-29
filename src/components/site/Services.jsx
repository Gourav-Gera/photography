import React from "react";
import ServiceCard from "@/components/site/ServiceCard";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="py-20 md:py-28 bg-[var(--gf-bg)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-[var(--gf-text)] leading-[1.05] max-w-2xl">
            Everything your function needs,{" "}
            <em className="italic text-[var(--gf-accent)]">under one roof</em>.
          </h2>
          <p className="max-w-md text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed">
            From the first roka to the vidaai: photos, films, reels, drone and
            bridal make-up, planned together so nothing is missed.
          </p>
        </div>

        <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {services.map((s, i) => (
            <li key={s.id} className={i === 0 ? "col-span-2 lg:col-span-1" : undefined}>
              <ServiceCard service={s} data-testid={`service-item-${i}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
