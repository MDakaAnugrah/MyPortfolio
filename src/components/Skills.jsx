import { skills } from "../data/skills.js";
import Reveal from "./Reveal.jsx";

export default function Skills() {
  return (
    <section id="skills" className="bg-coal py-24 sm:py-32">
      <div className="shell">
        <Reveal>
          <p className="label text-muted">02 / Skills</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Tools I work with.
          </h2>
        </Reveal>

        <div className="mt-16 border-t border-line">
          {skills.map((group, i) => (
            <Reveal
              key={group.group}
              delay={i * 0.05}
              className="grid gap-5 border-b border-line py-8 md:grid-cols-[200px_1fr]"
            >
              <h3 className="label pt-2 text-muted">{group.group}</h3>
              <ul className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-line px-4 py-2 font-mono text-sm transition-colors hover:bg-white hover:text-black"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
