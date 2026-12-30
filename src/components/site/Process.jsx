import React from "react";

const steps = [
  {
    title: "Send us your plan",
    text: "Choose your functions, photos and video, and add your dates and budget. You can also call or WhatsApp us.",
  },
  {
    title: "Get one clear quote",
    text: "We check your plan and budget, and give you a single price for all your functions.",
  },
  {
    title: "Plan the day together",
    text: "We fix the timings, the family photos you must have and your reel ideas before the day.",
  },
  {
    title: "Receive your photos and film",
    text: "You get your edited photos, video and album, as agreed in your plan.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      data-testid="process-section"
      className="pt-20 md:pt-28 bg-[var(--gf-bg)] text-[var(--gf-text)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
          How booking <em className="italic text-[var(--gf-accent)]">works</em>
        </h2>
        <ol className="mt-10 md:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {steps.map((step, i) => (
            <li key={step.title} className="pt-6 border-t border-[var(--gf-border)]">
              <span aria-hidden="true" className="font-display text-4xl text-[var(--gf-accent)]">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl md:text-3xl leading-tight">{step.title}</h3>
              <p className="mt-3 text-[var(--gf-text-soft)] leading-relaxed">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
