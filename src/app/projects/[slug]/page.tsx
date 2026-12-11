import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { projects } from "@/data/portfolio";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    keywords: project.techStack,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.shortDescription,
    },
  };
}

function ProjectCaseStudyFallback() {
  return (
    <div className="mt-6 animate-pulse space-y-6" aria-hidden="true">
      <div className="border-b border-[var(--border)] pb-8">
        <div className="h-3 w-40 rounded bg-[var(--bg-subtle)]" />
        <div className="mt-3 h-9 w-2/3 rounded bg-[var(--bg-subtle)]" />
        <div className="mt-4 h-5 w-full rounded bg-[var(--bg-subtle)]" />
        <div className="mt-2 h-5 w-5/6 rounded bg-[var(--bg-subtle)]" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-32 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]" />
        <div className="h-32 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)]" />
      </div>
    </div>
  );
}

async function ProjectCaseStudyContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <>
      <header className="mt-6 border-b border-[var(--border)] pb-8">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            {project.category}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.shortDescription}
          </p>

          <ul
            aria-label="Technology stack"
            className="mt-5 flex flex-wrap gap-2"
          >
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <GitHubIcon className="h-4 w-4" />
                {project.githubIsPlaceholder
                  ? "GitHub Profile (Repo link pending)"
                  : "View Source on GitHub"}
                <ExternalLink className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--text-primary)] px-3.5 py-2 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                Live Demo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </header>

        <div className="mt-10 space-y-10">
          <section aria-labelledby="problem-objective">
            <h2
              id="problem-objective"
              className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
            >
              01 / Problem &amp; Objective
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Problem Statement
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Objective
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.objective}
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="architecture">
            <h2
              id="architecture"
              className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
            >
              02 / Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.architectureSummary}
            </p>
            <div className="mt-4">
              <ArchitectureDiagram steps={project.architectureSteps} />
            </div>
          </section>

          <section aria-labelledby="contribution">
            <h2
              id="contribution"
              className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
            >
              03 / Individual Contribution
            </h2>
            <p className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.contribution}
            </p>
          </section>

          <section aria-labelledby="implementation">
            <h2
              id="implementation"
              className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
            >
              04 / Implementation Details
            </h2>
            <div className="mt-4 space-y-4">
              {project.implementationDetails.map((detail) => (
                <div
                  key={detail.title}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
                >
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {detail.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {detail.content}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="challenges">
            <h2
              id="challenges"
              className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
            >
              05 / Challenges &amp; Solutions
            </h2>
            <div className="mt-4 space-y-4">
              {project.challengesAndSolutions.map((item, idx) => (
                <div
                  key={idx}
                  className="grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:grid-cols-2"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Challenge
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                      Solution
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="results-limitations">
            <h2
              id="results-limitations"
              className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]"
            >
              06 / Results &amp; Limitations
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Observed Outcomes
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.resultsAndLimitations.results.map((res) => (
                    <li
                      key={res}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  Limitations &amp; Scope
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.resultsAndLimitations.limitations.map((lim) => (
                    <li
                      key={lim}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <span>{lim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <nav
          aria-label="Project navigation"
          className="mt-12 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-8 sm:flex-row"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              <span>{prevProject.title}</span>
            </Link>
          ) : (
            <span />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-end gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          )}
        </nav>
    </>
  );
}

export default function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  return (
    <article className="pb-16 pt-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Projects
        </Link>

        <Suspense fallback={<ProjectCaseStudyFallback />}>
          <ProjectCaseStudyContent params={params} />
        </Suspense>
      </div>
    </article>
  );
}
