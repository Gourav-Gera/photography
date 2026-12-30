import React from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { whatsappUrl } from "@/data/site";

export default function Faq() {
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="gf-section bg-[var(--gf-surface)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10 lg:gap-20">
        <div className="lg:col-span-4">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-[var(--gf-text)] leading-[1.05]">
            Before you <em className="italic text-[var(--gf-accent)]">book</em>
          </h2>
          <p className="mt-6 text-[var(--gf-text-soft)]">
            Something else on your mind?{" "}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--gf-accent-text)] font-normal underline underline-offset-4"
            >
              Ask us on WhatsApp
            </a>
          </p>
        </div>

        <div className="lg:col-span-8 divide-y divide-[var(--gf-border)] border-y border-[var(--gf-border)]">
          {faqs.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex items-center justify-between gap-6 py-5 md:py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-xl md:text-2xl text-[var(--gf-text)]">{q}</h3>
                <Plus
                  size={20}
                  aria-hidden="true"
                  className="flex-shrink-0 text-[var(--gf-accent)] transition-transform duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="pb-6 pr-10 max-w-2xl text-[var(--gf-text-soft)] leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
