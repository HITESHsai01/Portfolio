"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { GitHubIcon } from "./BrandIcons";
import { projects } from "@/data/portfolio";

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 px-6 py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--primary))]">
          {"// selected case studies"}
        </p>
        <h2
          id="projects-heading"
          className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[hsl(var(--foreground))] sm:text-4xl"
        >
          Projects.
        </h2>

        <div className="mt-12 flex flex-col gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
              className="glow-card group flex flex-col justify-between gap-8 rounded-[12px] border border-[hsl(var(--border))] bg-[hsl(var(--surface))] p-6 sm:p-8 lg:flex-row lg:items-center"
            >
              <div className="flex-1 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--primary))]">
                    {project.category}
                  </p>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="text-[hsl(var(--muted))] transition-colors hover:text-[hsl(var(--primary))]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[hsl(var(--foreground))]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-[hsl(var(--primary))]"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="max-w-xl text-sm font-light leading-relaxed text-[hsl(var(--muted))]">
                  {project.shortDescription}
                </p>

                <ul className="flex flex-wrap gap-2 pt-1">
                  {project.techStack.map((t) => (
                    <li
                      key={t}
                      className="rounded border border-[hsl(var(--border))] bg-[hsl(var(--surface-raised))] px-2.5 py-1 font-mono text-[10px] text-[hsl(var(--foreground))]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center font-mono text-xs font-medium text-[hsl(var(--primary))] transition-colors hover:text-[hsl(var(--primary-dark))]"
                  >
                    Read case study →
                  </Link>
                </div>
              </div>

              <div className="w-full rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-4 font-mono text-[11px] lg:w-[380px] lg:shrink-0">
                <div className="mb-3 flex items-center justify-between border-b border-[hsl(var(--border))] pb-2 text-[10px] text-[hsl(var(--muted))]">
                  <span>pipeline://{project.slug}</span>
                  <span className="text-[hsl(var(--primary))]">
                    {project.architectureSteps.length} stages
                  </span>
                </div>
                <ol className="space-y-2">
                  {project.architectureSteps.slice(0, 4).map((step) => (
                    <li
                      key={step.stage}
                      className="flex items-start gap-2.5 rounded border border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-3 py-2"
                    >
                      <span className="text-[hsl(var(--primary))]">
                        {step.stage}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[hsl(var(--foreground))]">
                          {step.component}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
