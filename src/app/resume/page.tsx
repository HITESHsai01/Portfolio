import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import {
  certifications,
  experiences,
  profile,
  projects,
  skillCategories,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume for ${profile.name} — ${profile.roleLine}`,
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="pb-16 pt-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <PrintResumeButton />
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-10">
          <header className="border-b border-[var(--border)] pb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {profile.name}
            </h1>
            <p className="mt-1 font-mono text-sm text-[var(--accent)]">
              {profile.roleLine}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
              <span>
                {profile.degree}, {profile.institution} ({profile.educationPeriod}) · CGPA: {profile.cgpa}
              </span>
              <span>·</span>
              <span>{profile.phone}</span>
              <span>·</span>
              <a
                href={profile.contacts.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--border-strong)] underline-offset-2"
              >
                {profile.contacts.github.value}
              </a>
              <span>·</span>
              <a
                href={profile.contacts.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--border-strong)] underline-offset-2"
              >
                {profile.contacts.linkedin.value}
              </a>
              <span>·</span>
              <span>{profile.contacts.email.value}</span>
            </div>
          </header>

          <section className="mt-6 border-b border-[var(--border)] pb-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Experience
            </h2>
            {experiences.map((exp) => (
              <div key={exp.company} className="mt-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {exp.role} — {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {exp.duration} | {exp.location}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="mt-6 border-b border-[var(--border)] pb-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {projects.map((project) => (
                <div key={project.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {project.techStack.slice(0, 4).join(" · ")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {project.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-b border-[var(--border)] pb-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Technical Skills
            </h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {skillCategories.map((group) => (
                <p key={group.category} className="text-sm text-[var(--text-secondary)]">
                  <span className="font-medium text-[var(--text-primary)]">
                    {group.category}:{" "}
                  </span>
                  {group.skills.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Certifications &amp; Achievements
            </h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
              {certifications.map((cert) => (
                <li key={`${cert.issuer}-${cert.name}`}>
                  <span className="font-medium text-[var(--text-primary)]">
                    {cert.name}
                  </span>{" "}
                  — {cert.issuer}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
