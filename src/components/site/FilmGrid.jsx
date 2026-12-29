import React, { useState } from "react";
import { Play } from "lucide-react";
import Modal from "@/components/site/Modal";
import Photo from "@/components/site/Photo";

// Film covers that open the YouTube player. On phones they scroll sideways.
// `feature` shows the first film at double size on larger screens.
export default function FilmGrid({ films, feature = false }) {
  const [selected, setSelected] = useState(null);
  const reels = films.every((film) => film.vertical);
  const columns = films.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  const width = films.length === 1 ? "w-full md:col-span-2" : "w-[82vw] sm:w-[60vw] md:w-auto";

  return (
    <>
      <ul
        className={`flex md:grid gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory -mx-6 px-6 scroll-px-6 md:mx-0 md:px-0 md:overflow-visible ${
          reels ? "md:grid-cols-3 lg:grid-cols-4" : columns
        }`}
      >
        {films.map((film, i) => {
          const large = feature && i === 0;
          // Between wide films, a vertical reel is shown whole instead of cut off
          const whole = film.vertical && !reels;
          return (
            <li
              key={film.id}
              className={`flex-shrink-0 snap-start ${reels ? "w-[60vw] sm:w-[40vw] md:w-auto" : width} ${
                large ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setSelected(film)}
                data-testid={`film-${film.id}`}
                className={`group relative block w-full overflow-hidden bg-black text-left focus-visible:-outline-offset-4 ${
                  reels ? "aspect-[3/4]" : "aspect-video"
                } ${large ? "md:aspect-auto md:h-full" : ""}`}
              >
                <Photo
                  photo={film.poster}
                  crop={film.vertical ? "portrait" : "full"}
                  alt=""
                  sizes={large ? "(min-width: 768px) 67vw, 82vw" : "(min-width: 768px) 33vw, 82vw"}
                  className={`absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                    whole ? "object-contain" : "object-cover"
                  }`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                {/* One row, so a long title can never run under the play button */}
                <span
                  className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 ${
                    large ? "md:p-8" : ""
                  }`}
                >
                  <span className="min-w-0">
                    <span
                      className={`block font-display text-2xl text-white leading-tight ${
                        large ? "md:text-4xl" : ""
                      }`}
                    >
                      <span className="sr-only">Play film: </span>
                      {film.title}
                    </span>
                    <span className="block mt-1 text-sm text-white/75">{film.note}</span>
                  </span>
                  <span
                    className={`flex-shrink-0 flex items-center justify-center rounded-full bg-white/90 text-black transition-transform duration-500 group-hover:scale-110 ${
                      large ? "w-12 h-12 md:w-20 md:h-20" : "w-12 h-12"
                    }`}
                  >
                    <Play fill="currentColor" size={large ? 24 : 18} className="ml-1" />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {selected && (
        <Modal
          label={selected.title}
          onClose={() => setSelected(null)}
          className={selected.vertical ? "w-[min(calc(100%-2rem),44svh)]" : "w-[calc(100%-2rem)] max-w-5xl"}
          data-testid="film-dialog"
        >
          <iframe
            src={`https://www.youtube.com/embed/${selected.id}?autoplay=1`}
            title={selected.title}
            className={`w-full bg-black ${selected.vertical ? "aspect-[9/16]" : "aspect-video"}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </Modal>
      )}
    </>
  );
}
