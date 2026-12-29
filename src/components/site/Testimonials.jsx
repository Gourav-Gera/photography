import React, { useState, useEffect } from "react";
import { Quote } from "lucide-react";

// Not shown on the site yet: these are sample reviews. Replace them with real
// customer reviews, then add <Testimonials /> back to src/pages/Home.jsx.
const testimonials = [
  {
    q: "They don't just capture weddings, they capture the feeling of the people you love. Our album gives us goosebumps every time.",
    name: "Ritika & Shaan",
    loc: "Udaipur Wedding",
  },
  {
    q: "Gera Films turned our pre-wedding into a short film we show everyone. Quietly perfect at everything — lighting, editing, the pace of it all.",
    name: "Meher & Aadi",
    loc: "Jaipur Pre-Wedding",
  },
  {
    q: "The drone work and the cinematic highlight are next level. Worth every rupee. They felt like family by day two.",
    name: "The Kapoors",
    loc: "Goa Destination",
  },
  {
    q: "Roka was tiny, just 30 guests — but the photos feel like a magazine shoot. Everyone in the family asks who shot it.",
    name: "Simran Gill",
    loc: "Delhi Roka",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((p) => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      data-testid="testimonials-section"
      aria-label="Client reviews"
      className="py-20 md:py-28 bg-[var(--gf-bg)] transition-colors duration-500"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        <Quote size={44} className="mx-auto text-[var(--gf-accent)]" strokeWidth={1} aria-hidden="true" />

        {/* All quotes share one grid cell, so the height never jumps */}
        <div className="grid mt-8">
          {testimonials.map((item, i) => (
            <figure
              key={item.name}
              aria-hidden={i !== active}
              className={`[grid-area:1/1] transition-opacity duration-700 ${
                i === active ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <blockquote
                data-testid={i === active ? "testimonial-quote" : undefined}
                className="font-display italic text-2xl md:text-4xl text-[var(--gf-text)] leading-[1.25]"
              >
                "{item.q}"
              </blockquote>
              <figcaption className="mt-8">
                <span className="block font-display text-2xl text-[var(--gf-text)]">{item.name}</span>
                <span className="block mt-1 text-sm text-[var(--gf-text-soft)]">{item.loc}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center" data-testid="testimonial-dots">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(i)}
              data-testid={`testimonial-dot-${i}`}
              aria-label={`Show review ${i + 1} of ${testimonials.length}`}
              aria-current={i === active}
              className="px-1.5 py-5"
            >
              <span
                className={`block h-[3px] transition-all ${
                  i === active ? "w-10 bg-[var(--gf-text)]" : "w-6 bg-[var(--gf-accent)] opacity-50"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
