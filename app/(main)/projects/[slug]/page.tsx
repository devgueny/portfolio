import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { getAllProjectSlugs, getProjectBySlug } from "@/content/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjectSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="container-main pb-24 pt-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-black"
      >
        <ArrowLeft size={15} />
        Back to projects
      </Link>

      {/* HEADER */}

      <header className="mb-14 mt-16 max-w-[750px]">
        <div className="eyebrow mb-6">
          {project.category} / {project.year}
        </div>

        <h1 className="text-4xl font-medium tracking-[-0.045em] sm:text-6xl">
          {project.title}
        </h1>

        <p className="mt-5 text-lg leading-8 text-muted">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-muted"
            >
              {technology}
            </span>
          ))}
        </div>
      </header>

      {/* IMAGE */}

      {project.image && (
        <div
          className="mb-16 aspect-[16/9] w-full rounded-sm bg-cover bg-center"
          style={{ backgroundImage: `url(${project.image})` }}
          role="img"
          aria-label={`Image illustrating ${project.title}`}
        />
      )}

      {/* PROJECT INFORMATION */}

      <div className="grid gap-14 sm:grid-cols-[200px_1fr]">
        <aside>
          <div className="section-divider pt-4">
            <p className="eyebrow">Project details</p>

            <p className="mt-4 text-sm">{project.category}</p>

            <p className="mt-2 text-sm text-muted">{project.year}</p>

            <p className="mt-2 text-sm text-muted">{project.status}</p>
          </div>

          {project.links && project.links.length > 0 && (
            <div className="section-divider mt-8 pt-4">
              <p className="eyebrow">Links</p>

              <div className="mt-4 flex flex-col gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm hover:text-[var(--accent)]"
                  >
                    {link.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="max-w-[650px]">
          {project.sections.map((section, index) => (
            <section key={section.heading} className="mb-12">
              <p className="eyebrow mb-4">
                {String(index + 1).padStart(2, "0")}
              </p>

              <h2 className="mb-4 text-xl font-medium tracking-tight">
                {section.heading}
              </h2>

              <p className="whitespace-pre-line text-[15px] leading-8 text-muted">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>

      <div className="section-divider mt-10 pt-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm hover:text-[var(--accent)]"
        >
          <ArrowLeft size={15} />
          Back to all projects
        </Link>
      </div>
    </article>
  );
}
