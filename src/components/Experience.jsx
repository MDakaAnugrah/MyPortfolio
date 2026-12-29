import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { experience } from "../data/experience.js";
import Reveal from "./Reveal.jsx";

function TimelineItem({ item, open, onToggle, current, id }) {
  return (
    <li className="relative border-b border-black pl-8">
      {/* Marker timeline: terisi untuk posisi saat ini */}
      <span
        className={`absolute -left-[6px] top-7 h-3 w-3 border border-black ${
          current ? "bg-black" : "bg-white"
        }`}
        aria-hidden="true"
      />

      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-start justify-between gap-4 py-6 text-left"
        >
          <span>
            <span className="block font-mono text-xs uppercase tracking-widest text-subtle">
              {item.period}
            </span>
            <span className="mt-2 block text-xl font-semibold sm:text-2xl">
              {item.role}
            </span>
            <span className="mt-1 block text-subtle">{item.company}</span>
          </span>
          <span className="mt-1 shrink-0" aria-hidden="true">
            {open ? <Minus size={20} /> : <Plus size={20} />}
          </span>
        </button>
      </h3>

      {/* Accordion tanpa library: animasi tinggi lewat grid-template-rows */}
      <div
        id={id}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="space-y-2 pb-6 text-subtle">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3">
                <span className="mt-2.5 h-px w-3 shrink-0 bg-black" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export default function Experience() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="experience" className="bg-white py-24 text-black sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <Reveal>
          <p className="label text-subtle">03 / Experience</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Where I have worked.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <ol className="border-l border-black border-t">
            {experience.map((item, i) => (
              <TimelineItem
                key={`${item.company}-${item.period}`}
                id={`exp-panel-${i}`}
                item={item}
                current={i === 0}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
