import React, { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import Contact from "@/components/site/Contact";
import FloatingCTA from "@/components/site/FloatingCTA";
import Photo from "@/components/site/Photo";
import PhotoViewer from "@/components/site/PhotoViewer";
import ServiceCard from "@/components/site/ServiceCard";
import FilmGrid from "@/components/site/FilmGrid";
import NotFound from "@/pages/NotFound";
import { filmsFor } from "@/data/films";
import { withCaptions } from "@/data/gallery";
import { getService, services } from "@/data/services";
import { serviceSeo } from "@/data/seo";
import { site, travelText, whatsappUrl } from "@/data/site";
import { useSeo } from "@/lib/useSeo";

export default function ServiceDetail() {
  const { id } = useParams();
  const service = getService(id);

  // The key resets the enquiry form when moving between services.
  return service ? <ServicePage key={id} service={service} /> : <NotFound />;
}

function ServicePage({ service }) {
  useSeo(useMemo(() => serviceSeo(service), [service]));

  const [viewing, setViewing] = useState(null);
  const [cover, ...rest] = service.images;
  const gallery = withCaptions(rest, service);
  const films = filmsFor(service.id);
  const index = services.indexOf(service);
  const related = [1, 2, 3].map((n) => services[(index + n) % services.length]);

  return (
    <>
      <Navbar />
      <main className="bg-[var(--gf-bg)] transition-colors duration-500">
        <section className="on-dark relative min-h-[80svh] flex items-end overflow-hidden bg-[var(--gf-bg)] text-[var(--gf-text)]">
          <div className="absolute inset-0 lg:left-[42%]">
            <Photo
              photo={cover}
              crop="responsive"
              sizes="100vw"
              eager
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/40 to-transparent lg:bg-gradient-to-r lg:via-[#0d0d0d]/10" />
          </div>
          <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-36 pb-12 md:pb-16">
            <nav aria-label="Breadcrumb" className="text-sm text-[var(--gf-text)]">
              <Link to="/#services" className="py-2 underline underline-offset-4 hover:text-[var(--gf-accent-text)]">
                All services
              </Link>
            </nav>
            <h1 className="mt-4 font-display font-light text-5xl md:text-7xl lg:text-8xl leading-[1] max-w-4xl">
              {service.title}{" "}
              <span className="block mt-3 text-2xl md:text-3xl text-[var(--gf-text-soft)]">
                in {site.address.city}, {site.address.district}
              </span>
            </h1>
          </div>
        </section>

        <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-6">
            <p className="font-display text-2xl md:text-3xl leading-snug text-[var(--gf-text)]">
              {service.desc}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="#contact" className="gf-btn-primary">
                Check your date <ArrowRight size={14} />
              </Link>
              <a
                href={whatsappUrl(`Hi Gera Films! I'd like to know more about ${service.title}.`)}
                target="_blank"
                rel="noreferrer"
                className="gf-btn-secondary"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl text-[var(--gf-text)]">What we cover</h2>
            <ul className="mt-5 grid sm:grid-cols-2 gap-x-8">
              {service.covers.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 py-3 border-b border-[var(--gf-border)] text-[var(--gf-text)]"
                >
                  <Check size={16} aria-hidden="true" className="mt-1 flex-shrink-0 text-[var(--gf-accent)]" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {gallery.length > 0 && (
          <section
            aria-label={`${service.title} photos`}
            className="pb-20 md:pb-28 max-w-[1440px] mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-4 md:gap-5"
          >
            {gallery.map(({ photo }, i) => {
              // An odd last photo fills the row instead of leaving a gap
              const wide = i === gallery.length - 1 && gallery.length % 2 === 1;
              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setViewing(i)}
                  data-testid={`service-photo-${i}`}
                  className={`group block w-full overflow-hidden bg-black focus-visible:-outline-offset-4 aspect-[4/3] ${
                    wide ? "md:col-span-2 md:aspect-[2/1]" : ""
                  }`}
                >
                  <span className="sr-only">View photo: </span>
                  {/* The 4:3 box crops the sides, so the photo is drawn a third wider */}
                  <Photo
                    photo={photo}
                    crop="full"
                    sizes={`(min-width: 768px) ${wide ? "100vw" : "67vw"}, calc(134vw - 64px)`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </section>
        )}
        {viewing !== null && (
          <PhotoViewer
            items={gallery}
            index={viewing}
            onChange={setViewing}
            onClose={() => setViewing(null)}
          />
        )}

        {films.length > 0 && (
          <section
            data-testid="service-films"
            className="pb-20 md:pb-28 max-w-[1440px] mx-auto px-6 md:px-12"
          >
            <h2 className="mb-8 font-display font-light text-4xl md:text-5xl text-[var(--gf-text)]">
              Watch our films
            </h2>
            <FilmGrid films={films} />
          </section>
        )}

        <section
          data-testid="service-tips"
          className="pb-20 md:pb-28 max-w-[1440px] mx-auto px-6 md:px-12"
        >
          <h2 className="font-display font-light text-4xl md:text-5xl text-[var(--gf-text)]">
            Planning tips
          </h2>
          <ul className="mt-8 grid md:grid-cols-3 gap-6 md:gap-10">
            {service.tips.map((tip) => (
              <li
                key={tip}
                className="pt-5 border-t border-[var(--gf-border)] text-[var(--gf-text-soft)] leading-relaxed"
              >
                {tip}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-[var(--gf-text-soft)]">
            Planning your budget?{" "}
            <Link
              to="/#pricing"
              className="text-[var(--gf-accent-text)] font-normal underline underline-offset-4"
            >
              See our photo, video and album prices
            </Link>{" "}
            or{" "}
            <Link
              to="/#planner"
              data-testid="service-planner-link"
              className="text-[var(--gf-accent-text)] font-normal underline underline-offset-4"
            >
              plan your functions
            </Link>
          </p>
          <p className="mt-3 text-[var(--gf-text-soft)]">
            We also travel to {travelText}. The quote depends on your location.
          </p>
        </section>

        <section className="py-20 md:py-28 bg-[var(--gf-surface)] transition-colors duration-500">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <h2 className="font-display font-light text-4xl md:text-5xl text-[var(--gf-text)]">
              More services in {site.address.city}
            </h2>
            <ul className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
              {related.map((s, i) => (
                <li key={s.id} className={i === 2 ? "hidden lg:block" : undefined}>
                  <ServiceCard service={s} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact defaultEventType={service.eventType} />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
