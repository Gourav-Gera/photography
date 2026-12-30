import React from "react";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import FloatingCTA from "@/components/site/FloatingCTA";
import { privacySeo } from "@/data/seo";
import { fullAddress, site } from "@/data/site";
import { useSeo } from "@/lib/useSeo";

// Describes what the code really does. Update it when the enquiry form, the
// services behind it or any tracking changes.
const sections = [
  {
    title: "What we collect",
    text: "When you send the enquiry form, we receive your name, phone number, the type and date of your event, and your email, plan, budget and message if you add them. If you call, WhatsApp or email us, we receive what you share there.",
  },
  {
    title: "Why we use it",
    text: "We use these details only to reply to you, check our dates, prepare a quote and plan your shoot. We do not sell them or use them for advertising.",
  },
  {
    title: "Where it is kept",
    text: "Your enquiry is sent to our email inbox and may be saved in our enquiry database. The companies that run our website, email and database handle it for us. The website also uses your internet address for a few minutes to stop spam.",
  },
  {
    title: "Cookies and other websites",
    text: "We do not use advertising or tracking cookies. Your browser only remembers whether you chose the light or dark theme. Our films play through YouTube, and links open WhatsApp, Instagram and Google Maps. Those services follow their own privacy policies.",
  },
];

export default function Privacy() {
  useSeo(privacySeo);

  return (
    <>
      <Navbar solid />
      <main
        data-testid="privacy-page"
        className="bg-[var(--gf-bg)] pt-36 md:pt-44 pb-20 md:pb-28 transition-colors duration-500"
      >
        <div className="max-w-3xl mx-auto px-6 md:px-12 lg:px-6">
          <h1 className="font-display font-light text-5xl md:text-6xl text-[var(--gf-text)]">
            Privacy policy
          </h1>
          <p className="mt-6 text-lg text-[var(--gf-text-soft)] leading-relaxed">
            How {site.name} handles the details you share with us on this website.
          </p>
          {sections.map(({ title, text }) => (
            <section key={title} className="mt-10">
              <h2 className="font-display text-3xl text-[var(--gf-text)]">{title}</h2>
              <p className="mt-3 text-[var(--gf-text-soft)] leading-relaxed">{text}</p>
            </section>
          ))}
          <section className="mt-10">
            <h2 className="font-display text-3xl text-[var(--gf-text)]">See or delete your details</h2>
            <p className="mt-3 text-[var(--gf-text-soft)] leading-relaxed">
              Ask us at any time to show, correct or delete your details. Write to{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-[var(--gf-accent-text)] font-normal underline underline-offset-4 [overflow-wrap:anywhere]"
              >
                {site.email}
              </a>
              , call {site.phoneDisplay}, or visit us at {fullAddress}.
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
