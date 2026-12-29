import React from "react";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { packages } from "../../data/packages.js";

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
            Photo, video and album{" "}
            <em className="italic text-[var(--gf-accent)]">prices</em>
          </h2>
          <p className="text-[var(--gf-text-soft)] max-w-md">
            These are starting prices. Your final quote depends on the location,
            the number of days and the team you need. For haldi, mehndi, reels
            or make-up, ask us for a custom quote.
          </p>
        </div>

        {/* On wide screens the cards share their rows, so each level lines up */}
        <div className="grid lg:grid-cols-3 gap-5 md:gap-6 lg:gap-y-0">
          {packages.map((p, i) => (
            <div
              key={p.name}
              data-testid={`pricing-card-${i}`}
              className={`p-7 md:p-10 lg:p-7 xl:p-10 flex flex-col lg:grid lg:row-span-5 lg:grid-rows-subgrid text-[var(--gf-text)] ${
                p.featured
                  ? "on-dark bg-[var(--gf-accent-deep)]"
                  : "bg-[var(--gf-bg)] transition-colors duration-500"
              }`}
            >
              <div className="pb-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-3xl md:text-4xl leading-none">{p.name}</h3>
                  {p.featured && (
                    <span className="flex-shrink-0 px-3 py-1 text-xs font-normal bg-[var(--gf-text)] text-[var(--gf-accent-deep)]">
                      For weddings
                    </span>
                  )}
                </div>
                <p className="text-sm mt-3 text-[var(--gf-text-soft)]">{p.tagline}</p>
              </div>
              <ul className="lg:grid lg:row-span-3 lg:grid-rows-subgrid">
                {p.options.map((option, level) => (
                  <li
                    key={option.name}
                    data-testid={`pricing-option-${i}-${level}`}
                    className={`py-6 border-t ${
                      p.featured ? "border-white/25" : "border-[var(--gf-border)]"
                    }`}
                  >
                    <h4 className="font-normal">{option.name}</h4>
                    <p className="mt-1 flex items-baseline gap-2">
                      <span className="font-display text-4xl">{option.price}</span>
                      <span className="text-sm text-[var(--gf-text-soft)]">onwards</span>
                    </p>
                    {level > 0 && (
                      <p className="mt-3 text-sm text-[var(--gf-text-soft)]">
                        Everything above, plus:
                      </p>
                    )}
                    <ul className="mt-3 space-y-2">
                      {option.includes.map((inc) => (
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
                  </li>
                ))}
              </ul>
              <Link
                to="#contact"
                aria-label={`Enquire about ${p.name}`}
                data-testid={`pricing-cta-${i}`}
                className={`mt-4 ${p.featured ? "gf-btn-primary" : "gf-btn-secondary"}`}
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
