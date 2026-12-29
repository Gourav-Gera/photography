import React from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/site/Navbar";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import FloatingCTA from "@/components/site/FloatingCTA";
import { notFoundSeo } from "@/data/seo";
import { useSeo } from "@/lib/useSeo";

export default function NotFound() {
  useSeo(notFoundSeo);

  return (
    <>
      <Navbar solid />
      <main data-testid="not-found-page">
        <section className="pt-44 pb-10 px-6 text-center">
          <h1 className="font-display font-light text-5xl md:text-6xl text-[var(--gf-text)]">
            Page not found
          </h1>
          <p className="mt-5 text-[var(--gf-text-soft)]">
            This page has moved or never existed.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/" className="gf-btn-primary">
              Back to Home
            </Link>
            <Link to="/#services" className="gf-btn-secondary">
              See our services
            </Link>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
