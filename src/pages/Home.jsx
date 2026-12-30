import React, { useState } from "react";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import Portfolio from "@/components/site/Portfolio";
import Films from "@/components/site/Films";
import About from "@/components/site/About";
import Pricing from "@/components/site/Pricing";
import Planner from "@/components/site/Planner";
import Locations from "@/components/site/Locations";
import Process from "@/components/site/Process";
import Faq from "@/components/site/Faq";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import FloatingCTA from "@/components/site/FloatingCTA";
import { homeSeo } from "@/data/seo";
import { useSeo } from "@/lib/useSeo";

export default function Home() {
  useSeo(homeSeo);

  // The plan made in the planner, passed on to the enquiry form
  const [plan, setPlan] = useState(null);

  return (
    <>
      <Navbar />
      <main data-testid="home-page">
        <Hero />
        <Services />
        <Portfolio />
        <Films />
        <About />
        <Pricing />
        <Planner onBook={setPlan} />
        <Locations />
        <Process />
        <Faq />
        <Contact plan={plan} />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
