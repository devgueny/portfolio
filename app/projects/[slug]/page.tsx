import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { getAllProjectSlugs, getProjectBySlug } from "@/content/projects";
import ProjectContentRenderer from "@/components/projects/project-content-renderer";
import CustomContent from "@/content/custom-content";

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

async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* HEADER */}
      <header className="mb-14 mt-8 flex w-full flex-col justify-center gap-10 md:flex-row">
        {/* IMAGE: second on mobile, first on md+ */}
        {project.image && (
          <div
            className="order-2 mb-16 md:aspect-square aspect-video rounded-xl bg-cover bg-center md:order-1 md:w-1/3"
            style={{ backgroundImage: `url(${project.image})` }}
            role="img"
            aria-label={`Image illustrating ${project.title}`}
          />
        )}

        {/* TEXT: first on mobile, second on md+ */}
        <div className="order-1 w-full md:order-2">
          <h1 className="text-4xl font-medium tracking-[-0.045em] md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-5 md:max-w-120 text-lg leading-8 text-muted">
            {project.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-border px-3 py-1.5 text-xs text-muted"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* PROJECT INFORMATION */}
      <div className="grid gap-14 md:grid-cols-[200px_1fr]">
        <aside>
          <div className="section-divider pt-4">
            <p className="eyebrow">Project details</p>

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
                    className="flex items-center gap-2 text-sm hover:text-accent"
                  >
                    {link.label}
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="md:max-w-162.5 max-w-3xl">
          {project.sections.map((section) => (
            <section key={section.heading} className="mb-12">
              <h2 className="mb-4 text-xl font-medium tracking-tight">
                {section.heading}
              </h2>

              {section.content && (
                <ProjectContentRenderer blocks={section.content} />
              )}

              {section.custom && <CustomContent id={section.custom} />}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

function ProjectSkeleton() {
  return (
    <div className="mb-14 mt-16 animate-pulse">
      <div className="mb-6 h-4 w-32 rounded bg-border" />
      <div className="h-12 w-2/3 rounded bg-border" />
      <div className="mt-5 h-6 w-full max-w-xl rounded bg-border" />
    </div>
  );
}

export default function ProjectPage({ params }: Props) {
  return (
    <article className="container-main pb-24 pt-16">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-black"
      >
        <ArrowLeft size={15} />
        Back to projects
      </Link>

      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectContent params={params} />
      </Suspense>

      <div className="section-divider mt-10 pt-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm hover:text-accent"
        >
          <ArrowLeft size={15} />
          Back to all projects
        </Link>
      </div>
    </article>
  );
}
