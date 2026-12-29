import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

const links = [
  { label: "Services", to: "/#services" },
  { label: "Work", to: "/#portfolio" },
  { label: "Films", to: "/#films" },
  { label: "About", to: "/#about" },
  { label: "Pricing", to: "/#pricing" },
  { label: "Contact", to: "#contact" },
];

// `solid` is for pages without a dark photo behind the navbar.
export default function Navbar({ solid = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark" || !theme) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const overPhoto = !solid && !scrolled && !open;

  const themeToggle = (
    <button
      type="button"
      onClick={toggleTheme}
      className="p-3 text-[var(--gf-text-soft)] hover:text-[var(--gf-text)] transition-colors"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );

  return (
    <header
      data-testid="main-nav"
      className={`fixed top-0 inset-x-0 z-50 border-b transition-colors duration-500 ${
        overPhoto
          ? "on-dark bg-transparent border-transparent"
          : "bg-[color-mix(in_srgb,var(--gf-bg)_95%,transparent)] backdrop-blur-md border-[var(--gf-border)]"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between h-20">
        <Link to="/" data-testid="brand-logo" className="flex items-baseline gap-2">
          <span className="font-display text-2xl md:text-3xl tracking-tight text-[var(--gf-text)]">
            Gera
          </span>
          <span className="font-display italic text-2xl md:text-3xl text-[var(--gf-accent)]">
            Films
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className="py-2 text-xs font-normal uppercase tracking-[0.18em] text-[var(--gf-text)] hover:text-[var(--gf-accent-text)] transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          {themeToggle}
          <Link
            to="#contact"
            data-testid="nav-book-cta"
            className="gf-btn-primary"
            style={{ padding: "0.75rem 1.5rem" }}
          >
            Book a Shoot
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden -mr-3">
          {themeToggle}
          <button
            type="button"
            data-testid="mobile-menu-toggle"
            onClick={() => setOpen(!open)}
            className="p-3 text-[var(--gf-text)]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-[var(--gf-bg)] border-t border-[var(--gf-border)] flex flex-col px-6 py-4"
          >
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                className="py-3 text-sm font-normal uppercase tracking-[0.18em] text-[var(--gf-text)]"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="#contact"
              onClick={() => setOpen(false)}
              data-testid="mobile-book-cta"
              className="gf-btn-primary my-3"
            >
              Book a Shoot
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
