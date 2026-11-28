import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Info } from "lucide-react";

import { ProjectCard } from "@/components/project-card";
import { getFeaturedProjects, projects } from "@/content/projects";
import ModelViewer from "@/components/3d/model-viewer";
import TypingAnimation from "@/components/typing-animation";

export default function Home() {
  const featuredProjects = getFeaturedProjects();

  return (
    <div className="container-main">
      {/* HERO */}

      <section className="pb-24 pt-24 sm:pb-40 flex relative">
        <div className="z-10">
          <div className="eyebrow mb-8 flex items-center gap-3">
            Engineering · Coding · Curiosity
          </div>

          <h1 className="max-w-[760px] text-5xl font-medium leading-20 tracking-tighter sm:text-7xl grid items-center gap-2 grid-rows-2">
            <TypingAnimation />
            <span>
              I&apos;m{" "}
              <span className="text-[var(--accent-foreground)]">Evgueny</span>
            </span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-8">
            <p className="max-w-[410px] text-[15px] leading-7 text-muted-foreground">
              I&apos;m a student interested in engineering, physics and coding.
              <br />
              <br />
              This page contains some of my projects, experiments and things
              I&apos;ve found interesting along the way.
            </p>

            <Link
              href="#projects"
              className="flex items-center gap-2 text-sm font-medium transition-colors"
            >
              Explore my work
              <ArrowDownRight size={17} />
            </Link>
          </div>
        </div>

        <div className=" w-[40vw] z-0 absolute right-0 top-25 ">
          <ModelViewer model="/models/raspberry.glb" />
          <Link
            href={"/raspberry-pi-mechanical-drawing.pdf"}
            className="flex justify-center items-center gap-1 absolute -bottom-10 right-0 text-sm text-muted"
          >
            <Info size={14} />
            Modeled in Blender
          </Link>
        </div>
      </section>

      {/* PROJECTS */}

      <section id="projects" className="scroll-mt-12 pb-24">
        <div className="section-divider mb-10 flex items-center justify-between pt-5">
          <div>
            <p className="eyebrow">01 / Selected work</p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight">
              Things I&apos;ve worked on.
            </h2>
          </div>

          <span className="font-mono text-xs text-muted-foreground">
            {String(projects.length).padStart(2, "0")} projects
          </span>
        </div>

        {featuredProjects.length > 0 ? (
          <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="rounded-sm bg-[var(--surface)] px-6 py-16 text-center">
            <p className="text-sm text-muted-foreground">
              New projects are currently taking shape.
            </p>
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Link
            href="#projects"
            className="border-b border-[var(--foreground)] pb-1 text-sm transition-colors hover:text-[var(--accent)]"
          >
            More projects coming soon
          </Link>
        </div>
      </section>

      {/* ABOUT */}

      <section id="about" className="scroll-mt-12 pb-24">
        <div className="section-divider pt-5">
          <p className="eyebrow">02 / A little about me</p>

          <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_1.2fr]">
            <h2 className="text-3xl font-medium leading-tight tracking-tight">
              Curious by nature.
              <br />
              Interested in how
              <br />
              things work.
            </h2>

            <div className="max-w-[480px]">
              <p className="text-[15px] leading-7 text-muted-foreground">
                I love the feeling of figuring out the basic principles of
                everyday things around me. One weekend, I went to fix a{" "}
                <span className="font-medium text-foreground">
                  jammed vertical-opening door
                </span>
                . I ended up spending the next two hours studying its mechanism
                just to understand how it was able to open both vertically and
                horizontally. That{" "}
                <span className="font-medium text-foreground">
                  rabbit-hole of curiosity
                </span>{" "}
                is what makes me want to study engineering.
              </p>

              <p className="mt-5 text-[15px] leading-7 text-muted-foreground">
                I enjoy physics, web development, and self-hosting. I built my
                own{" "}
                <span className="font-medium text-foreground">
                  TrueNAS home server
                </span>{" "}
                and maintain Docker-based services like Nextcloud, Immich, and
                Home Assistant for my family, which has taught me a lot about{" "}
                <span className="font-medium text-foreground">
                  hardware reliability and system troubleshooting
                </span>
                . I&apos;ve also explored app and game development, using those
                web skills to build this portfolio from scratch. I&apos;m always
                looking for something new to explore. In school, I chose{" "}
                <span className="font-medium text-foreground">
                  Physique-Chimie and Mathematics (alongside Mathématiques
                  Expertes)
                </span>{" "}
                to be able to pursue what interests me.
              </p>

              <Link
                href="#projects"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--accent)]"
              >
                Explore my projects
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTERESTS */}

      <section className="pb-20">
        <div className="section-divider pt-5">
          <p className="eyebrow">03 / Current interests</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Physics",
              "Applied mathematics",
              "Electronics",
              "Programming",
              "Robotics",
              "Scientific computing",
              "Engineering",
              "Problem solving",
            ].map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-[var(--border)] px-4 py-2 text-xs text-muted-foreground transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
