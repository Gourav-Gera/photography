import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import Photo from "@/components/site/Photo";
import { photos } from "@/data/photos";

const slides = [photos.wedding, photos.bride, photos.rishikesh, photos.familyDance];
const FIRST_WAIT = 3000;
const SLIDE_TIME = 6000;

// The changing photo behind the hero text. Only the first photo is part of the
// page, so the first paint stays fast. The others are added one at a time, each
// while the photo before it is on screen.
export default function HeroSlider({ children }) {
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(1);
  const [playing, setPlaying] = useState(true);
  const photosRef = useRef(null);

  const show = (index) => {
    setCurrent(index);
    setMounted((m) => Math.min(slides.length, Math.max(m, index + 2)));
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const timer = setTimeout(() => setMounted((m) => Math.max(m, 2)), FIRST_WAIT);
    return () => clearTimeout(timer);
  }, []);

  const started = mounted > 1;
  useEffect(() => {
    if (!started || !playing) return;
    const timer = setInterval(() => {
      const next = (current + 1) % slides.length;
      // On a slow connection the photo on screen stays until the next is here
      const img = photosRef.current.children[next]?.querySelector("img");
      if (img?.complete && img.naturalWidth > 0) show(next);
    }, SLIDE_TIME);
    return () => clearInterval(timer);
  }, [started, playing, current]);

  const loadAll = () => setMounted(slides.length);

  return (
    <>
      <div className="absolute inset-x-0 top-0 h-[68%] lg:h-full lg:left-[38%] overflow-hidden">
        <div ref={photosRef} data-testid="hero-slides">
          {slides.slice(0, mounted).map((photo, i) => (
            <div
              key={photo.src}
              aria-hidden={i !== current}
              className={`gf-slide ${i === current ? "gf-slide-on" : ""} ${started ? "gf-slide-zoom" : ""}`}
            >
              <Photo
                photo={photo}
                crop="responsive"
                sizes="125vw"
                eager={i === 0}
                className="w-full h-full object-cover"
                data-testid={i === 0 ? "hero-image" : undefined}
              />
            </div>
          ))}
        </div>
        {children}
      </div>
{/* 
      <div
        role="group"
        aria-label="Photo slideshow"
        onPointerEnter={loadAll}
        onFocus={loadAll}
        data-testid="hero-slider-controls"
        className="absolute z-10 right-3 top-20 lg:top-auto lg:right-28 lg:bottom-8 flex items-center"
      >
        {slides.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => show(i)}
            aria-label={`Show photo ${i + 1} of ${slides.length}`}
            aria-current={i === current}
            data-testid={`hero-slide-${i}`}
            className="group h-11 px-1"
          >
            <span
              className={`block h-0.5 transition-all duration-500 ${
                i === current ? "w-8 bg-white" : "w-4 bg-white/50 group-hover:bg-white"
              }`}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          data-testid="hero-slider-toggle"
          className="h-11 w-11 flex items-center justify-center text-white/80 hover:text-white transition-colors"
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div> */}
    </>
  );
}
