import React from "react";
import { Link } from "react-router-dom";
import Photo from "@/components/site/Photo";
import { photos } from "@/data/photos";
import { site } from "@/data/site";

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="gf-section bg-[var(--gf-surface)] transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-14 lg:gap-24 items-center">
        <div className="lg:col-span-6 relative pb-16 md:pb-20">
          <Photo
            photo={photos.preWedding}
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="w-4/5 aspect-[4/5] object-cover"
            data-testid="about-image"
          />
          <Photo
            photo={photos.engagementBride}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="absolute bottom-0 right-0 w-1/2 aspect-[4/5] object-cover border-8 border-[var(--gf-surface)] transition-colors duration-500"
          />
        </div>

        <div className="lg:col-span-6">
          <h2
            data-testid="about-title"
            className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-[var(--gf-text)] leading-[1.05]"
          >
            A Ladwa photography studio with a{" "}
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
              across Kurukshetra district and beyond. You may also know us as{" "}
              {site.alsoKnownAs}, the name on many of our{" "}
              <a
                href={site.youtube}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--gf-accent-text)] font-normal underline underline-offset-4"
              >
                YouTube films
              </a>
              .
            </p>
          </div>

          <Link to="#contact" className="gf-btn-primary mt-10">
            Book a Shoot
          </Link>
        </div>
      </div>
    </section>
  );
}
