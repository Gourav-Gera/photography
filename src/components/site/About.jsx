import React from "react";
import { Link } from "react-router-dom";
import Photo from "@/components/site/Photo";
import { photos } from "@/data/photos";

const stats = [
  { value: "400+", label: "Weddings shot" },
  { value: "50+", label: "Cities covered" },
  { value: "98%", label: "Referrals" },
];

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="py-20 md:py-28 bg-[var(--gf-bg)] transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14 lg:gap-24 items-center">
        <div className="lg:col-span-6 relative pb-16 md:pb-20">
          <Photo
            photo={photos.preWedding}
            className="w-4/5 aspect-[4/5] object-cover"
            data-testid="about-image"
          />
          <Photo
            photo={photos.bride}
            className="absolute bottom-0 right-0 w-1/2 aspect-[4/5] object-cover border-8 border-[var(--gf-bg)] transition-colors duration-500"
          />
        </div>

        <div className="lg:col-span-6">
          <h2
            data-testid="about-title"
            className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-[var(--gf-text)] leading-[1.05]"
          >
            A Ladwa studio with a{" "}
            <em className="italic text-[var(--gf-accent)]">cinematic</em> soul
          </h2>

          <div className="mt-8 space-y-5 text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed">
            <p>
              Gera Films was started in 2017 with a single belief: a wedding is
              not a production line but a private cinema. Every couple, every
              family and every ritual deserves a film that feels unmistakably
              theirs.
            </p>
            <p>
              Today we're a tight-knit team of photographers, cinematographers,
              drone pilots and editors, based on Indri Road in Ladwa and working
              across Kurukshetra district and beyond.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 pt-8 border-t border-[var(--gf-border)]">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-sm text-[var(--gf-text-soft)]">{s.label}</dt>
                <dd className="font-display text-3xl md:text-4xl text-[var(--gf-text)]">{s.value}</dd>
              </div>
            ))}
          </dl>

          <Link to="#contact" className="gf-btn-primary mt-10">
            Book a Shoot
          </Link>
        </div>
      </div>
    </section>
  );
}
