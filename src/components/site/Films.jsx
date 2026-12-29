import React from "react";
import FilmGrid from "@/components/site/FilmGrid";
import { homeFilms } from "@/data/films";
import { site } from "@/data/site";

export default function Films() {
  return (
    <section
      id="films"
      data-testid="films-section"
      className="on-dark py-20 md:py-28 bg-[var(--gf-bg)] text-[var(--gf-text)]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Wedding and pre-wedding{" "}
            <em className="italic text-[var(--gf-accent)]">films</em>
          </h2>
          <p className="text-[var(--gf-text-soft)] max-w-md">
            Our films are edited like short cinema: paced to feeling, scored
            with care, and built to be re-watched on every anniversary.
          </p>
        </div>

        <FilmGrid films={homeFilms} feature />

        <a
          href={site.youtube}
          target="_blank"
          rel="noreferrer"
          className="gf-btn-secondary mt-10"
          data-testid="films-youtube"
        >
          More on YouTube
        </a>
      </div>
    </section>
  );
}
