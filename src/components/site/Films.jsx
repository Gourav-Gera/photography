import React, { useState, useEffect, useRef } from "react";
import { Play, X } from "lucide-react";
import Photo from "@/components/site/Photo";
import { photos } from "@/data/photos";
import { site } from "@/data/site";

const films = [
  {
    title: "Rishikesh Pre Wedding Shoot",
    place: "Rishikesh · 2026",
    poster: photos.rishikesh,
    videoUrl: "https://www.youtube.com/embed/HOiXW4F4VdQ",
  },
  {
    title: "Wedding Highlight",
    place: "Wedding film · 2024",
    poster: photos.wedding,
    videoUrl: "https://www.youtube.com/embed/z8Ii4l21NkU",
  },
  {
    title: "Wedding Night",
    place: "Ladwa · 2021",
    poster: photos.bride,
    videoUrl: "https://www.youtube.com/embed/YWh9f-_Kx5Q",
  },
];

export default function Films() {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  // A native modal dialog handles Escape, focus trapping and returning focus.
  useEffect(() => {
    if (!selected) return;
    dialogRef.current.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  const close = () => dialogRef.current.close();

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

        <ul className="flex md:grid md:grid-cols-3 gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 scroll-px-6 md:mx-0 md:px-0 md:overflow-visible">
          {films.map((f) => (
            <li key={f.title} className="w-[78vw] sm:w-[46vw] md:w-auto flex-shrink-0 snap-start">
              <button
                type="button"
                onClick={() => setSelected(f)}
                className="group relative block w-full aspect-[4/5] overflow-hidden text-left grain focus-visible:-outline-offset-4"
              >
                <Photo
                  photo={f.poster}
                  alt=""
                  sizes="(min-width: 768px) 33vw, 78vw"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <span className="absolute inset-0 m-auto w-16 h-16 flex items-center justify-center rounded-full bg-white/90 text-black transition-transform duration-500 group-hover:scale-110">
                  <Play fill="currentColor" size={20} className="ml-1" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                  <span className="block font-display text-2xl md:text-3xl text-white leading-tight">
                    <span className="sr-only">Play film: </span>
                    {f.title}
                  </span>
                  <span className="block mt-1 text-sm text-[var(--gf-text-soft)]">{f.place}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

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

      {selected && (
        <dialog
          ref={dialogRef}
          aria-label={selected.title}
          onClose={() => setSelected(null)}
          onClick={(e) => e.target === e.currentTarget && close()}
          className="m-auto w-[calc(100%-2rem)] max-w-5xl bg-transparent p-0 backdrop:bg-black/95"
          data-testid="film-dialog"
        >
          <div className="flex justify-end">
            <button
              type="button"
              onClick={close}
              className="p-3 m-1 text-white hover:text-[var(--gf-accent)] transition-colors"
              aria-label="Close film"
            >
              <X size={28} />
            </button>
          </div>
          <iframe
            src={`${selected.videoUrl}?autoplay=1`}
            title={selected.title}
            className="w-full aspect-video bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </dialog>
      )}
    </section>
  );
}
