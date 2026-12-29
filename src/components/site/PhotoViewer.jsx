import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Modal from "@/components/site/Modal";
import Photo from "@/components/site/Photo";

const arrow =
  "p-3 border border-[var(--gf-border)] hover:bg-[var(--gf-accent-deep)] hover:border-[var(--gf-accent-deep)] transition-colors";

// Shows one gallery photo uncropped. Move with the buttons, arrow keys or a swipe.
export default function PhotoViewer({ items, index, onChange, onClose }) {
  const touchX = useRef(null);
  const item = items[index];
  const move = (step) => onChange((index + step + items.length) % items.length);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };

  const onTouchEnd = (e) => {
    const distance = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
  };

  return (
    <Modal
      label="Photo viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="w-[calc(100%-2rem)] max-w-6xl"
      data-testid="photo-viewer"
    >
      <div
        onTouchStart={(e) => {
          touchX.current = e.changedTouches[0].clientX;
        }}
        onTouchEnd={onTouchEnd}
      >
        <Photo
          key={item.photo.src}
          photo={item.photo}
          crop="full"
          sizes="(min-width: 1200px) 1152px, 100vw"
          eager
          className="gf-fade w-full h-[62svh] md:h-[70svh] object-contain"
        />
      </div>
      <div className="mt-4 mb-2 flex flex-wrap items-center justify-between gap-4">
        <div aria-live="polite">
          <p className="font-display text-2xl md:text-3xl leading-tight">{item.title}</p>
          <p className="mt-1 text-sm text-[var(--gf-text-soft)]">
            {item.cat} · {index + 1} of {items.length}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="#contact"
            onClick={onClose}
            className="mr-2 py-2 text-sm font-normal text-[var(--gf-accent-text)] underline underline-offset-4"
          >
            Book a shoot like this
          </Link>
          {items.length > 1 && (
            <>
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={arrow}>
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next photo"
                data-testid="viewer-next"
                className={arrow}
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
