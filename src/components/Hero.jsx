import { lazy, Suspense, useRef } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import useMediaQuery from "../hooks/useMediaQuery.js";
import useScrollProgress from "../hooks/useScrollProgress.js";

// Three.js cukup berat, jadi dimuat terpisah dan hanya di desktop
const Hero3D = lazy(() => import("./Hero3D.jsx"));

// Pengganti statis untuk mobile / reduced motion
function HeroStatic() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="0.8"
      className="h-[60%] w-auto opacity-20"
      aria-hidden="true"
    >
      <polygon points="100,10 178,55 178,145 100,190 22,145 22,55" />
      <polygon points="100,52 142,76 142,124 100,148 58,124 58,76" />
      <line x1="100" y1="100" x2="178" y2="55" />
      <line x1="100" y1="100" x2="100" y2="190" />
      <line x1="100" y1="100" x2="22" y2="55" />
      <line x1="100" y1="10" x2="100" y2="52" />
      <line x1="178" y1="145" x2="142" y2="124" />
      <line x1="22" y1="145" x2="58" y2="124" />
    </svg>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const progress = useScrollProgress(ref);
  const fade = useTransform(progress, [0, 0.85], [1, 0]);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduceMotion = useReducedMotion();
  const use3D = isDesktop && !reduceMotion;

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-black"
    >
      {/* Visual 3D di kanan (desktop) atau SVG statis (mobile) */}
      <motion.div
        style={{ opacity: fade }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center lg:left-[40%]"
        aria-hidden="true"
      >
        {use3D ? (
          <Suspense fallback={null}>
            <Hero3D progress={progress} />
          </Suspense>
        ) : (
          <HeroStatic />
        )}
      </motion.div>

      <div className="shell relative z-10 pb-24 pt-28">
        <p className="label text-muted">Full-Stack Web Developer</p>
        <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          Muhammad
          <br />
          Daka Anugrah
        </h1>
        <p className="mt-8 max-w-md text-lg text-muted">
          I build responsive, user-centered web applications.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="border border-white bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-white px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
          >
            Contact Me
          </a>
        </div>
        <p className="mt-12 font-mono text-xs text-muted">
          Batam, Riau Island, Indonesia
        </p>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 p-2 text-muted"
        aria-label="Scroll to About"
      >
        <ChevronDown size={28} className="motion-safe:animate-blink" />
      </a>
    </section>
  );
}
