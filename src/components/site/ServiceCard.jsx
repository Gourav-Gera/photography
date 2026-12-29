import React from "react";
import { Link } from "react-router-dom";
import Photo from "@/components/site/Photo";

export default function ServiceCard({ service, ...props }) {
  return (
    <Link
      to={`/service/${service.id}`}
      className="on-dark group relative block overflow-hidden aspect-[3/4] sm:aspect-[4/5] bg-[var(--gf-surface)] text-[var(--gf-text)]"
      {...props}
    >
      <Photo
        photo={service.images[0]}
        alt=""
        sizes="(min-width: 1024px) 33vw, calc(50vw - 30px)"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-7">
        <h3 className="font-display text-2xl md:text-4xl leading-none group-hover:text-[var(--gf-accent-text)] transition-colors">
          {service.title}
        </h3>
        <p className="mt-2 text-sm md:text-base text-[var(--gf-text-soft)]">{service.short}</p>
      </div>
    </Link>
  );
}
