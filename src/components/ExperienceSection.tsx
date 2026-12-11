"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, CheckCircle2, ExternalLink } from "lucide-react";
import { certifications, experiences } from "@/data/portfolio";

export function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 border-y border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-6 py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--primary))]">
            {"// industry & credentials"}
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[hsl(var(--foreground))] sm:text-4xl"
          >
            Experience &amp; Credentials.
          </h2>

          <div className="mt-10 space-y-6">
            {experiences.map((exp) => (
              <motion.article
                key={`${exp.company}-${exp.role}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="glow-card rounded-[12px] border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-xl font-bold text-[hsl(var(--foreground))]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[hsl(var(--primary))]">
                      {exp.company}
                    </p>
                  </div>
                  <div className="font-mono text-[11px] text-[hsl(var(--muted))] sm:text-right">
                    <p>{exp.duration}</p>
                    <p>{exp.location}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm font-light leading-relaxed text-[hsl(var(--muted))]">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[hsl(var(--border))] pt-5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-light text-[hsl(var(--foreground))]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[hsl(var(--primary))]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-2.5 py-1 font-mono text-[10px] text-[hsl(var(--primary))]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--muted))]">
            Certifications &amp; Achievements
          </h3>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {certifications.map((item, idx) => (
              <motion.article
                key={`${item.issuer}-${item.name}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                className="glow-card flex flex-col justify-between rounded-lg border border-[hsl(var(--border))] border-t-2 border-t-[hsl(var(--primary))] bg-[hsl(var(--background))] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--primary))]">
                      {item.type === "Achievement" ? (
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {item.type}
                    </span>
                    {item.date && (
                      <span className="font-mono text-[10px] text-[hsl(var(--muted))]">
                        {item.date}
                      </span>
                    )}
                  </div>

                  <h4 className="mt-3 text-base font-semibold text-[hsl(var(--foreground))]">
                    {item.name}
                  </h4>
                  <p className="mt-1 text-xs font-light text-[hsl(var(--muted))]">
                    {item.issuer}
                  </p>
                  {item.note && (
                    <p className="mt-2 text-xs font-light leading-relaxed text-[hsl(var(--muted))]">
                      {item.note}
                    </p>
                  )}
                </div>

                {(item.credentialId || item.verificationUrl) && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[hsl(var(--border))] pt-3 font-mono text-[10px] text-[hsl(var(--muted))]">
                    {item.credentialId && <span>ID: {item.credentialId}</span>}
                    {item.verificationUrl && (
                      <a
                        href={item.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[hsl(var(--primary))] hover:text-[hsl(var(--primary-dark))]"
                      >
                        Verify credential
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
