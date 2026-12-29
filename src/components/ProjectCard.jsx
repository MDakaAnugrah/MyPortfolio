import { ArrowRight } from "lucide-react";

export default function ProjectCard({ project }) {
  const tags = (project.tech_tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <article className="group flex flex-col border border-line transition-colors hover:border-white">
      <div className="aspect-video overflow-hidden bg-line">
        {project.thumbnail_url && (
          <img
            src={project.thumbnail_url}
            alt={`${project.title} thumbnail`}
            loading="lazy"
            className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-muted">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="border border-line px-2 py-1 font-mono text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <a
          href={project.link_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 self-start font-mono text-sm font-medium underline-offset-4 hover:underline"
        >
          View
          <ArrowRight size={16} aria-hidden="true" />
          <span className="sr-only">{project.title} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
