import { useCallback, useEffect, useState } from "react";
import { fallbackProjects } from "../data/fallbackProjects.js";
import ProjectCard from "./ProjectCard.jsx";
import Reveal from "./Reveal.jsx";

// API hanya dipakai saat development (diproxy Vite ke /api) atau kalau
// VITE_API_URL diisi. Build produksi tanpa VITE_API_URL memakai data statis.
const API_URL = import.meta.env.VITE_API_URL ?? "";
const USE_API = import.meta.env.DEV || API_URL !== "";

function SkeletonCard() {
  return (
    <div className="border border-line" aria-hidden="true">
      <div className="aspect-video animate-pulse bg-line" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-1/2 animate-pulse bg-line" />
        <div className="h-4 w-full animate-pulse bg-line" />
        <div className="h-4 w-3/4 animate-pulse bg-line" />
      </div>
    </div>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  const load = useCallback(async (signal) => {
    if (!USE_API) {
      setProjects(fallbackProjects);
      setStatus("ready");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch(`${API_URL}/api/projects`, { signal });
      if (!res.ok) throw new Error(`API responded ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data) || data.length === 0)
        throw new Error("Empty response");
      setProjects(data);
      setStatus("ready");
    } catch (err) {
      if (err.name === "AbortError") return;
      // FALLBACK_DATA: API tidak bisa dipakai, tampilkan data statis
      setProjects(fallbackProjects);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  return (
    <section id="projects" className="bg-coal py-24 sm:py-32">
      <div className="shell">
        <Reveal>
          <p className="label text-muted">04 / Projects</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Selected work.
          </h2>
        </Reveal>

        {status === "error" && (
          <div
            role="alert"
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-line px-4 py-3 font-mono text-xs text-muted"
          >
            <span>
              Could not reach the projects API. Showing saved data instead.
            </span>
            <button
              type="button"
              onClick={() => load()}
              className="border border-line px-3 py-1 text-white transition-colors hover:bg-white hover:text-black"
            >
              Retry
            </button>
          </div>
        )}

        <div
          className="mt-12 grid gap-6 md:grid-cols-2"
          aria-busy={status === "loading"}
        >
          {status === "loading"
            ? [0, 1, 2, 3].map((i) => <SkeletonCard key={i} />)
            : projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
        </div>
      </div>
    </section>
  );
}
