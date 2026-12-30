import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  OTHER_PLACE,
  dayOptions,
  defaultPlan,
  extras,
  functions,
  levels,
  planSummary,
  planToEnquiry,
  quotePlan,
  readPlan,
} from "@/data/planner";
import { site, whatsappUrl } from "@/data/site";
import { todayInIndia } from "../../../lib/inquiryRules.js";

// Visitors choose their functions and see a starting price straight away.
// `onBook` receives the plan as values for the enquiry form.
export default function Planner({ onBook }) {
  const [plan, setPlan] = useState(defaultPlan);
  const [today, setToday] = useState();
  const formRef = useRef(null);
  const navigate = useNavigate();

  // The form holds the choices, so any made before React started are kept
  const readForm = () => setPlan(readPlan(new FormData(formRef.current)));
  useEffect(() => {
    readForm();
    setToday(todayInIndia());
  }, []);

  const quote = quotePlan(plan);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (quote.empty) return;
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
        onChange={readForm}
        onSubmit={handleSubmit}
        className="max-w-[1440px] mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start"
      >
        <div className="lg:col-span-7">
          <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
            Plan your <em className="italic text-[var(--gf-accent)]">functions</em>
          </h2>
          <p className="mt-6 max-w-lg text-[var(--gf-text-soft)] text-base md:text-lg leading-relaxed">
            Choose what you need and see a starting price. Then send us the plan
            on WhatsApp or with the form.
          </p>

          <div className="mt-10 space-y-8">
            <Choices legend="Which functions?" name="functions" type="checkbox" options={functions} />
            <Choices legend="How many days?" name="days" options={dayOptions} />
            <Choices legend="What should we make?" name="level" options={levels} />
            <Choices legend="Anything extra?" name="extras" type="checkbox" options={extras} />
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              <label className="block">
                <span className="block mb-1 font-normal">Where is it?</span>
                <select
                  name="place"
                  defaultValue={defaultPlan.place}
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
                  data-testid="planner-date"
                  className="gf-input"
                />
              </label>
            </div>
          </div>
        </div>

        <div className="on-dark lg:col-span-5 lg:sticky lg:top-28 p-7 md:p-10 bg-[var(--gf-accent-deep)] text-[var(--gf-text)]">
          <div role="status" data-testid="planner-result">
            <Result quote={quote} />
          </div>
          {quote.includes.length > 0 && (
            <ul className="mt-6 pt-6 border-t border-white/25 space-y-2">
              {quote.includes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check size={16} aria-hidden="true" className="mt-1 flex-shrink-0 text-[var(--gf-accent-text)]" />
                  {item}
                </li>
              ))}
            </ul>
          )}
          {quote.separate.length > 0 && (
            <p data-testid="planner-separate" className="mt-6 pt-6 border-t border-white/25">
              <span className="font-normal">Quoted separately:</span> {quote.separate.join(", ")}
            </p>
          )}
          {!quote.empty && (
            <div className="mt-8 grid gap-3">
              <a
                href={whatsappUrl(
                  `Hi Gera Films! This is my plan from your website:\n\n${planSummary(plan)}\n\nPlease confirm the date and share a final quote.`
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
      </form>
    </section>
  );
}

function Result({ quote }) {
  if (quote.empty) {
    return <p className="font-display text-3xl leading-tight">Choose a function to see the price</p>;
  }
  if (!quote.package) {
    return (
      <>
        <p className="font-display text-4xl leading-tight">A quote made for you</p>
        <p className="mt-3 text-[var(--gf-text-soft)]">
          This has no fixed price. Send us your plan and we will reply with one.
        </p>
      </>
    );
  }
  return (
    <>
      <p>
        {quote.package.name}, {quote.option.name.toLowerCase()}
      </p>
      <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
        <span className="font-display text-6xl xl:text-7xl leading-none">{quote.option.price}</span>
        <span className="text-[var(--gf-text-soft)]">onwards</span>
      </p>
    </>
  );
}

// Checkboxes, or radio buttons whose value is the option's position in the list.
function Choices({ legend, name, type = "radio", options }) {
  return (
    <fieldset>
      <legend className="mb-3 font-normal">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, i) => {
          const value = option.id ?? i;
          return (
            <label key={value} className="relative cursor-pointer">
              <input
                type={type}
                name={name}
                value={value}
                defaultChecked={
                  type === "radio" ? defaultPlan[name] === i : defaultPlan[name].includes(value)
                }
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
