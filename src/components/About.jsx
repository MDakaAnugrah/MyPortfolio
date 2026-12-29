import Reveal from "./Reveal.jsx";

const FACTS = [
  { label: "Role", value: "Full-Stack Web Developer" },
  { label: "Focus", value: "Frontend" },
  { label: "Location", value: "Batam, Riau Island, Indonesia" },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 text-black sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md border border-black bg-black lg:mx-0">
            {/* Ganti public/photo.jpg dengan foto asli */}
            <img
              src="/photo.jpg"
              alt="Portrait of Muhammad Daka Anugrah"
              className="h-full w-full object-cover grayscale"
              loading="lazy"
            />
            <span className="absolute bottom-4 left-4 flex items-center gap-2 border border-black bg-white px-3 py-2 font-mono text-xs uppercase tracking-widest">
              <span className="h-2 w-2 bg-black" aria-hidden="true" />
              Available for work
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col justify-center">
          <p className="label text-subtle">01 / About</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Frontend first, full stack when it counts.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-subtle">
            I am a full-stack web developer based in Batam, with a focus on the
            frontend. I build responsive, user-centered web applications, from
            React interfaces to the Express and MySQL services behind them. Most
            of my work is on internal business systems such as container depot
            management, purchasing, and ERP modules, where a clear interface and
            reliable reporting matter most.
          </p>

          <dl className="mt-10 border-t border-black">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="flex items-baseline justify-between gap-6 border-b border-black py-3"
              >
                <dt className="label text-subtle">{fact.label}</dt>
                <dd className="text-right text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
