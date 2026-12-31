import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import HeroSlider from "@/components/site/HeroSlider";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="on-dark relative min-h-[100svh] flex items-end lg:items-center overflow-hidden bg-[var(--gf-bg)] text-[var(--gf-text)]"
    >
      <HeroSlider>
        {/* Keeps the navbar readable, then blends the photo into the text side */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/70 to-transparent lg:bg-gradient-to-r lg:via-[#0d0d0d]/20" />
      </HeroSlider>

    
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
