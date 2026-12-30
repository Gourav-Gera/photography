import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Phone, Mail, MapPin, Instagram, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { fullAddress, mapsUrl, site, whatsappUrl } from "@/data/site";
import { eventTypes } from "@/data/services";
import { PHONE_ERROR, isValidPhone, todayInIndia } from "../../../lib/inquiryRules.js";

const API = "/api";

const contactLinks = [
  { label: "Call", value: site.phoneDisplay, href: `tel:${site.phone}`, icon: Phone, id: "contact-phone" },
  { label: "WhatsApp", value: "Chat with us", href: whatsappUrl(), icon: MessageCircle, external: true, id: "contact-whatsapp" },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail, id: "contact-email" },
  { label: "Instagram", value: site.instagramHandle, href: site.instagram, icon: Instagram, external: true, id: "contact-instagram" },
  { label: "Studio", value: fullAddress, href: mapsUrl, icon: MapPin, external: true, id: "contact-map" },
];

const emptyForm = (eventType) => ({
  name: "",
  phone: "",
  email: "",
  event_type: eventType,
  event_date: "",
  message: "",
  website: "",
});

// `plan` holds form values from the price planner on the home page.
export default function Contact({ defaultEventType = eventTypes[0], plan = null }) {
  const [form, setForm] = useState(() => emptyForm(defaultEventType));
  const [loading, setLoading] = useState(false);
  const [today, setToday] = useState();
  const formRef = useRef(null);
  const phoneRef = useRef(null);

  // Keeps anything typed or autofilled before React started. The date is set
  // here because the page itself was built on an earlier day.
  useEffect(() => {
    const typed = Object.fromEntries(new FormData(formRef.current));
    setForm((f) => ({ ...f, ...typed }));
    setToday(todayInIndia());
  }, []);

  // A new plan replaces the previous one, and keeps anything the visitor typed
  const lastPlan = useRef("");
  useEffect(() => {
    if (!plan) return;
    const previous = lastPlan.current;
    lastPlan.current = plan.message;
    setForm((f) => {
      const typed = (previous ? f.message.replace(previous, "") : f.message).trim();
      return {
        ...f,
        event_type: plan.event_type,
        event_date: plan.event_date || f.event_date,
        message: typed ? `${plan.message}\n\n${typed}` : plan.message,
      };
    });
    toast.success("Your plan is in the form. Add your name and phone to send it.");
  }, [plan]);

  // Shows our message in the browser's own error bubble next to the field
  useEffect(() => {
    phoneRef.current.setCustomValidity(
      form.phone && !isValidPhone(form.phone.trim()) ? PHONE_ERROR : ""
    );
  }, [form.phone]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.event_type) {
      toast.error("Please share your name, phone, and event type.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      // The body is not JSON when the server itself is down
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast.success(data.message || "Thank you — we'll reach out within 24 hours.");
        setForm(emptyForm(defaultEventType));
      } else {
        toast.error(data.detail || "Something went wrong. Please WhatsApp us instead.");
      }
    } catch (err) {
      console.error("Form submission error:", err);
      toast.error("Something went wrong. Please WhatsApp us instead.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-20 md:py-28 bg-[var(--gf-bg)] transition-colors duration-500"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <h2
            data-testid="contact-title"
            className="font-display font-light text-4xl md:text-5xl lg:text-6xl text-[var(--gf-text)] leading-[1.05]"
          >
            Book your <em className="italic text-[var(--gf-accent)]">shoot</em>
          </h2>
          <p className="mt-6 text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed">
            Share a few details and we'll get back within 24 hours with
            availability, ideas, and a tailored quote.
          </p>

          <address className="mt-8 not-italic">
            {contactLinks.map(({ label, value, href, icon: Icon, external, id }) => (
              <a
                key={id}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                data-testid={id}
                className="flex items-start gap-4 py-2.5 group"
              >
                <Icon size={18} aria-hidden="true" className="mt-1 flex-shrink-0 text-[var(--gf-accent)]" />
                <span>
                  <span className="block text-sm text-[var(--gf-text-soft)]">{label}</span>
                  <span className="block font-normal text-[var(--gf-text)] group-hover:text-[var(--gf-accent-text)] transition-colors [overflow-wrap:anywhere]">
                    {value}
                  </span>
                </span>
              </a>
            ))}
          </address>
        </div>

        {/* action and method only matter if it is sent before JavaScript has loaded */}
        <form
          ref={formRef}
          action={`${API}/inquiries`}
          method="post"
          onSubmit={handleSubmit}
          data-testid="inquiry-form"
          className="lg:col-span-7 bg-[var(--gf-surface)] p-6 md:p-12 transition-colors duration-500"
        >
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <Field label="Full name" required>
              <input
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                className="gf-input"
                placeholder="Your name"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                data-testid="input-name"
                required
              />
            </Field>
            <Field label="Phone" required>
              <input
                ref={phoneRef}
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                className="gf-input"
                placeholder="10-digit mobile number"
                autoComplete="tel"
                maxLength={25}
                data-testid="input-phone"
                required
              />
            </Field>
            <Field label="Email">
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="gf-input"
                placeholder="you@email.com"
                autoComplete="email"
                data-testid="input-email"
              />
            </Field>
            <Field label="Event date">
              <input
                name="event_date"
                type="date"
                min={today}
                value={form.event_date}
                onChange={handleChange}
                className="gf-input"
                data-testid="input-date"
              />
            </Field>
            <Field label="What's the occasion?" className="md:col-span-2">
              <select
                name="event_type"
                value={form.event_type}
                onChange={handleChange}
                className="gf-input"
                data-testid="input-event-type"
              >
                {eventTypes.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Tell us more" className="md:col-span-2">
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={plan ? 7 : 4}
                maxLength={2000}
                className="gf-input resize-none"
                placeholder="City and venue, number of days, photos, video or album..."
                data-testid="input-message"
              />
            </Field>
          </div>

          {/* Spam trap: people never see this, bots fill it in */}
          <div className="hidden" aria-hidden="true">
            <input
              name="website"
              value={form.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            data-testid="submit-inquiry-btn"
            className="gf-btn-primary w-full sm:w-auto mt-10 disabled:opacity-50"
          >
            {loading ? "Sending…" : "Send Inquiry"} <ArrowRight size={14} />
          </button>
          <p className="mt-5 text-sm text-[var(--gf-text-soft)]">
            We use these details only to answer your enquiry. See our{" "}
            <Link
              to="/privacy"
              data-testid="form-privacy-link"
              className="text-[var(--gf-accent-text)] font-normal underline underline-offset-4"
            >
              privacy policy
            </Link>
            .
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({ label, required = false, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="block mb-1 text-sm font-normal text-[var(--gf-text)]">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
      {children}
    </label>
  );
}
