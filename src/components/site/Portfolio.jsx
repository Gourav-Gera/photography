import React, { useState } from "react";
import Photo from "@/components/site/Photo";
import PhotoViewer from "@/components/site/PhotoViewer";
import { categories, firstShown, gallery } from "@/data/gallery";
import { site } from "@/data/site";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [touched, setTouched] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [viewing, setViewing] = useState(null);

  const all = filter === "All";
  const items = all ? gallery : gallery.filter((item) => item.cat === filter);
  const shown = all && !showAll ? items.slice(0, firstShown) : items;

  return (
    <section
      id="portfolio"
      data-testid="portfolio-section"
      className="py-20 md:py-28 bg-[var(--gf-surface)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-[var(--gf-text)] leading-[1.05]">
            Wedding and event{" "}
            <em className="italic text-[var(--gf-accent)]">photography</em>
          </h2>
          <p className="text-[var(--gf-text-soft)] max-w-md">
            Every photo here is from a real Gera Films shoot. See our latest work
            on{" "}
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-[var(--gf-accent-text)] font-normal underline underline-offset-4"
            >
              Instagram
            </a>
            .
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter photos"
          className="flex flex-wrap gap-x-7 gap-y-1 mb-8 border-b border-[var(--gf-border)]"
          data-testid="portfolio-filters"
        >
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setFilter(c);
                setTouched(true);
              }}
              aria-pressed={filter === c}
              data-testid={`filter-${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
              className={`relative py-3 text-sm font-normal transition-colors ${
                filter === c
                  ? "text-[var(--gf-accent-text)]"
                  : "text-[var(--gf-text-soft)] hover:text-[var(--gf-text)]"
              }`}
            >
              {c}
              {filter === c && (
                <span className="absolute -bottom-px inset-x-0 h-[2px] bg-[var(--gf-accent)]" />
              )}
            </button>
          ))}
        </div>

        {/* The key restarts the fade each time the filter changes */}
        <ul
          key={filter}
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 ${
            touched ? "gf-fade" : ""
          }`}
        >
          {shown.map((item, i) => {
            const large = all && i === 0;
            return (
              <li key={item.title} className={large ? "col-span-2 row-span-2" : undefined}>
                <button
                  type="button"
                  onClick={() => setViewing(i)}
                  data-testid={`portfolio-item-${i}`}
                  className={`on-dark group relative block w-full overflow-hidden bg-black text-left focus-visible:-outline-offset-4 ${
                    large ? "aspect-[3/4] md:aspect-auto md:h-full" : "aspect-[3/4]"
                  }`}
                >
                  <Photo
                    photo={item.photo}
                    sizes={
                      large
                        ? "(min-width: 1024px) 50vw, (min-width: 768px) 67vw, 100vw"
                        : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, calc(50vw - 30px)"
                    }
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 p-4 md:p-5 pt-16 bg-gradient-to-t from-black/80 to-transparent text-[var(--gf-text)]">
                    <span className="sr-only">View photo: </span>
                    <span
                      className={`block font-display leading-tight ${
                        large ? "text-2xl md:text-4xl" : "text-xl md:text-2xl"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="text-sm text-[var(--gf-text-soft)]">{item.cat}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {shown.length < items.length && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            data-testid="portfolio-show-all"
            className="gf-btn-secondary mt-10"
          >
            Show all {items.length} photos
          </button>
        )}
      </div>

      {/* The viewer goes through every photo of the filter, also the hidden ones */}
      {viewing !== null && (
        <PhotoViewer
          items={items}
          index={viewing}
          onChange={setViewing}
          onClose={() => setViewing(null)}
        />
      )}
    </section>
  );
}
