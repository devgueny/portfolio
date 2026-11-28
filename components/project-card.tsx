import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/content/projects";

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="project-card group block"
    >
      <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-[var(--surface)]">
        {project.image ? (
          <div
            className="project-image absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${project.image})` }}
            role="img"
            aria-label={`Cover image for ${project.title}`}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <span className="font-mono text-3xl text-[var(--accent)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="eyebrow">{project.category}</span>
          </div>
        )}

        <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight size={15} className="project-arrow" />
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[16px] font-medium tracking-tight">
            {project.title}
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-muted">
            {project.subtitle}
          </p>
        </div>

        <span className="shrink-0 pt-1 font-mono text-[11px] text-muted">
          {project.year}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[10px] text-muted"
          >
            {technology}
          </span>
        ))}
      </div>
    </Link>
  );
}
