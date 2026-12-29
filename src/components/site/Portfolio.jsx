import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Photo from "@/components/site/Photo";
import { photos } from "@/data/photos";

const categories = ["All", "Wedding", "Haldi & Mehndi", "Pre-Wedding", "Birthdays", "Drone"];

// Captions describe the photo. Add a couple's name or place only for our own work.
const work = [
  { cat: "Wedding", photo: photos.wedding, title: "Two families, one evening" },
  { cat: "Pre-Wedding", photo: photos.rishikesh, title: "By the river, Rishikesh" },
  { cat: "Wedding", photo: photos.bride, title: "The Ladwa bride" },
  { cat: "Pre-Wedding", photo: photos.engagement, title: "Just engaged" },
  { cat: "Haldi & Mehndi", photo: photos.haldiCouple, title: "Haldi laughter" },
  { cat: "Pre-Wedding", photo: photos.preWedding, title: "In the hills" },
  { cat: "Haldi & Mehndi", photo: photos.mehndiBangles, title: "Mehndi and bangles" },
  { cat: "Birthdays", photo: photos.firstBirthday, title: "First year" },
  { cat: "Drone", photo: photos.aerialRiver, title: "From above" },
  { cat: "Haldi & Mehndi", photo: photos.haldiPetals, title: "Petals in the air" },
  { cat: "Birthdays", photo: photos.birthdayDecor, title: "Cake time" },
  { cat: "Wedding", photo: photos.brideDetail, title: "Bridal details" },
  { cat: "Drone", photo: photos.aerialHills, title: "Open country" },
];

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const items = filter === "All" ? work : work.filter((w) => w.cat === filter);

  return (
    <section
      id="portfolio"
      data-testid="portfolio-section"
      className="py-20 md:py-28 bg-[var(--gf-surface)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-[var(--gf-text)] leading-[1.05]">
            Moments we <em className="italic text-[var(--gf-accent)]">live for</em>
          </h2>
          <p className="text-[var(--gf-text-soft)] max-w-md">
            The colours, rituals and faces we love to photograph. See our latest
            shoots on Instagram.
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
              onClick={() => setFilter(c)}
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
                <motion.span
                  layoutId="active-underline"
                  className="absolute -bottom-px inset-x-0 h-[2px] bg-[var(--gf-accent)]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item, i) => (
              <motion.figure
                layout
                key={item.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="on-dark group relative overflow-hidden aspect-[3/4]"
                data-testid={`portfolio-item-${i}`}
              >
                <Photo
                  photo={item.photo}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 md:p-5 pt-16 bg-gradient-to-t from-black/80 to-transparent text-[var(--gf-text)]">
                  <span className="block font-display text-xl md:text-2xl leading-tight">
                    {item.title}
                  </span>
                  <span className="text-sm text-[var(--gf-text-soft)]">{item.cat}</span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
