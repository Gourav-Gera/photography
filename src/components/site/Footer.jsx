import React from "react";
import { Instagram, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { fullAddress, mapsUrl, site } from "@/data/site";
import { services } from "@/data/services";

const explore = [
  { label: "Work", to: "/#portfolio" },
  { label: "Films", to: "/#films" },
  { label: "About", to: "/#about" },
  { label: "Planner", to: "/#planner" },
  { label: "FAQ", to: "/#faq" },
  { label: "Contact", to: "#contact" },
];

const heading = "font-display text-xl";
const link =
  "inline-block py-1 text-[var(--gf-text-soft)] hover:text-[var(--gf-accent-text)] text-sm transition-colors";
const social =
  "w-11 h-11 flex items-center justify-center border border-[var(--gf-border)] hover:bg-[var(--gf-accent-deep)] hover:border-[var(--gf-accent-deep)] transition-colors";

export default function Footer() {
  return (
    <footer
      data-testid="footer"
      className="on-dark bg-black text-[var(--gf-text)] pt-16 md:pt-20 pb-28 lg:pb-10"
    >
      
    </footer>
  );
}
