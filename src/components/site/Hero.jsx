import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Photo from "@/components/site/Photo";
import { photos } from "@/data/photos";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="on-dark relative min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-[var(--gf-bg)] text-[var(--gf-text)]"
    >
      <div className="absolute inset-x-0 top-0 h-[68%] lg:h-full lg:left-[38%]">
        <Photo
          photo={photos.wedding}
          eager
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="w-full h-full object-cover"
          data-testid="hero-image"
        />
        {/* Keeps the navbar readable, then blends the photo into the text side */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/70 to-transparent lg:bg-gradient-to-r lg:via-[#0d0d0d]/20" />
      </div>

      <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-[42svh] pb-28 lg:pt-32 lg:pb-20">
        <div className="max-w-2xl">
          <h1 data-testid="hero-title">
            <span className="overline block gf-rise" data-testid="hero-overline">
              Wedding photographer in {site.address.city}, {site.address.district}
            </span>
            <span className="block font-display font-light text-5xl md:text-7xl xl:text-8xl leading-[0.98] tracking-tight mt-5 gf-rise [animation-delay:120ms]">
              Love stories, told in{" "}
              <em className="italic text-[var(--gf-accent)]">light</em> and frame.
            </span>
          </h1>

          <p
            className="mt-6 text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed max-w-md gf-rise [animation-delay:240ms]"
            data-testid="hero-description"
          >
            Weddings, haldi, mehndi, birthdays, reels and bridal make-up. One
            local team for every function in your family.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 gf-rise [animation-delay:360ms]">
            <Link to="#contact" className="gf-btn-primary" data-testid="hero-book-btn">
              Book a Shoot <ArrowRight size={14} />
            </Link>
            <Link to="#portfolio" className="gf-btn-secondary" data-testid="hero-portfolio-btn">
              View Portfolio
            </Link>
          </div>

          <dl
            className="mt-10 lg:mt-14 flex items-center gap-8 md:gap-12 gf-rise [animation-delay:480ms]"
            data-testid="hero-stats"
          >
            <Stat value="400+" label="Weddings" />
            <Stat value="8+ Yrs" label="Experience" />
            <Stat value="50+" label="Cities" />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="flex flex-col-reverse gap-1">
      <dt className="text-sm text-[var(--gf-text-soft)]">{label}</dt>
      <dd className="font-display text-3xl md:text-4xl">{value}</dd>
    </div>
  );
}
