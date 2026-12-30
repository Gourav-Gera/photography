import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getPackage, packages } from "@/data/packages";
import {
  BUDGET_MAX_LENGTH,
  OTHER_PLACE,
  dayOptions,
  defaultPlan,
  extras,
  functions,
  isEdited,
  isEmpty,
  photoOptions,
  planLines,
  planSummary,
  planToEnquiry,
  readPlan,
  startPlan,
  videoOptions,
} from "@/data/planner";
import { site, whatsappUrl } from "@/data/site";
import { todayInIndia } from "../../../lib/inquiryRules.js";

// Shows what the studio normally does. Visitors start from one of the packages,
// change anything, add their budget and send it.
// `onBook` receives the plan as values for the enquiry form.
export default function Planner({ onBook }) {
  const [plan, setPlan] = useState(defaultPlan);
  // The choices the fields start with. A new `key` draws them again.
  const [start, setStart] = useState({ key: 0, plan: defaultPlan });
  const [today, setToday] = useState();
  const formRef = useRef(null);
  const navigate = useNavigate();

  const loadPackage = (base, current) => {
    const next = startPlan(base, current);
    setPlan(next);
    setStart((s) => ({ key: s.key + 1, plan: next }));
  };

  // The form holds the choices, so any made before React started are kept
  useEffect(() => {
    const current = readPlan(new FormData(formRef.current));
    if (current.base === defaultPlan.base) setPlan(current);
    else loadPackage(current.base, current);
    setToday(todayInIndia());
  }, []);

  const handleChange = (e) => {
    const current = readPlan(new FormData(formRef.current));
    if (e.target.name === "base") loadPackage(current.base, current);
    else setPlan(current);
  };

  const empty = isEmpty(plan);
  const edited = isEdited(plan);
  const packageName = getPackage(plan.base).name;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (empty) return;
    onBook(planToEnquiry(plan));
    navigate("#contact");
  };

  return (
    <section
      id="planner"
      data-testid="planner-section"
      className="pt-20 md:pt-28 bg-[var(--gf-bg)] text-[var(--gf-text)] transition-colors duration-500"
    >
      <form
        ref={formRef}
        onChange={handleChange}
        onSubmit={handleSubmit}
        className="max-w-[1440px] mx-auto px-6 md:px-12"
      >
        <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
          Plan your <em className="italic text-[var(--gf-accent)]">functions</em>
        </h2>
        <p className="mt-6 max-w-xl text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed">
          Start with what we normally do, change anything you like and add your
          budget. Send it to us and we will reply with a quote.
        </p>

        <fieldset className="mt-10 md:mt-14">
          <legend className="mb-3 font-normal">Our usual plans</legend>
          <div className="grid lg:grid-cols-3 gap-3 md:gap-5">
            {packages.map((p) => (
              <label key={p.id} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="base"
                  value={p.id}
                  defaultChecked={p.id === defaultPlan.base}
                  data-testid={`planner-base-${p.id}`}
                  className="peer sr-only"
                />
                <span className="block h-full p-6 md:p-8 bg-[var(--gf-surface)] border border-[var(--gf-border)] transition-colors hover:border-[var(--gf-text)] peer-checked:border-[var(--gf-accent)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--gf-accent)]">
                  <span className="flex items-center justify-between gap-4">
                    <span className="font-display text-3xl leading-none">{p.name}</span>
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full border ${
                        plan.base === p.id
                          ? "bg-[var(--gf-accent-deep)] border-[var(--gf-accent-deep)] text-white"
                          : "border-[var(--gf-text-soft)] text-transparent"
                      }`}
                    >
                      <Check size={14} />
                    </span>
                  </span>
                  <span className="block mt-3 text-sm text-[var(--gf-text-soft)]">{p.tagline}</span>
                  <span className="block mt-5 space-y-1.5">
                    {p.details.map((detail) => (
                      <span key={detail} className="block">
                        {detail}
                      </span>
                    ))}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div key={start.key} data-testid="planner-choices" className="lg:col-span-7 space-y-8">
            <Choices legend="Which functions?" name="functions" options={functions} start={start.plan} />
            <Choices legend="How many days?" name="days" options={dayOptions} start={start.plan} />
            <Choices legend="Photos" name="photos" options={photoOptions} start={start.plan} />
            <Choices
              legend="Video"
              hint="The complete wedding video is 3 to 4 hours long and covers every ritual."
              name="video"
              options={videoOptions}
              start={start.plan}
            />
            <Choices legend="Album and extras" name="extras" options={extras} start={start.plan} />
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              <label className="block">
                <span className="block mb-1 font-normal">Where is it?</span>
                <select
                  name="place"
                  defaultValue={start.plan.place}
                  data-testid="planner-place"
                  className="gf-input"
                >
                  <optgroup label="Near our studio">
                    {site.areas.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="We travel to">
                    {site.travelAreas.map(({ name }) => (
                      <option key={name}>{name}</option>
                    ))}
                    <option>{OTHER_PLACE}</option>
                  </optgroup>
                </select>
              </label>
              <label className="block">
                <span className="block mb-1 font-normal">First date, if you know it</span>
                <input
                  type="date"
                  name="date"
                  min={today}
                  defaultValue={start.plan.date}
                  data-testid="planner-date"
                  className="gf-input"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="block mb-1 font-normal">Your budget in rupees</span>
                <input
                  type="text"
                  name="budget"
                  maxLength={BUDGET_MAX_LENGTH}
                  defaultValue={start.plan.budget}
                  placeholder="The amount you have in mind"
                  autoComplete="off"
                  data-testid="planner-budget"
                  className="gf-input"
                />
              </label>
            </div>
          </div>

          <div
            data-testid="planner-result"
            className="on-dark lg:col-span-5 lg:sticky lg:top-28 p-7 md:p-10 bg-[var(--gf-accent-deep)] text-[var(--gf-text)]"
          >
            <h3 className="font-display text-4xl leading-none">Your plan</h3>
            <p role="status" className="mt-3 text-[var(--gf-text-soft)]">
              {empty
                ? "Choose at least one thing you need."
                : edited
                  ? `${packageName}, with your changes`
                  : `${packageName}, as we normally do it`}
            </p>
            {!empty && (
              <dl className="mt-6 border-t border-white/25">
                {planLines(plan).map(({ label, value }) => (
                  <div key={label} className="py-3 border-b border-white/25 sm:grid sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                    <dt className="text-[var(--gf-text-soft)]">{label}</dt>
                    <dd className="font-normal [overflow-wrap:anywhere]">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {edited && (
              <button
                type="button"
                onClick={() => loadPackage(plan.base, plan)}
                data-testid="planner-reset"
                className="mt-3 py-2 inline-flex items-center gap-2 font-normal underline underline-offset-4"
              >
                <RotateCcw size={14} aria-hidden="true" /> Undo my changes
              </button>
            )}
            {!empty && (
              <div className="mt-6 grid gap-3">
                <a
                  href={whatsappUrl(
                    `Hi Gera Films! This is my plan from your website:\n\n${planSummary(plan)}\n\nPlease confirm the date and share a quote.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="planner-whatsapp"
                  className="gf-btn-primary"
                >
                  <MessageCircle size={14} aria-hidden="true" /> Send on WhatsApp
                </a>
                <button type="submit" data-testid="planner-book" className="gf-btn-secondary">
                  Use the form <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </form>
    </section>
  );
}

// Checkboxes for options with an id. Plain text options are radio buttons whose
// value is the position in the list. `start` is the plan they begin with.
function Choices({ legend, hint, name, options, start }) {
  return (
    <fieldset aria-describedby={hint && `planner-${name}-hint`}>
      <legend className="mb-3 font-normal">{legend}</legend>
      {hint && (
        <p id={`planner-${name}-hint`} className="-mt-2 mb-3 text-[var(--gf-text-soft)]">
          {hint}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((option, i) => {
          const value = option.id ?? i;
          return (
            <label key={value} className="relative cursor-pointer">
              <input
                type={option.id ? "checkbox" : "radio"}
                name={name}
                value={value}
                defaultChecked={option.id ? start[name].includes(value) : start[name] === i}
                data-testid={`planner-${name}-${value}`}
                className="peer sr-only"
              />
              <span className="block px-4 py-3 border border-[var(--gf-border)] text-[var(--gf-text-soft)] font-normal transition-colors hover:border-[var(--gf-text)] peer-checked:bg-[var(--gf-text)] peer-checked:border-[var(--gf-text)] peer-checked:text-[var(--gf-bg)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--gf-accent)]">
                {option.label ?? option}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
