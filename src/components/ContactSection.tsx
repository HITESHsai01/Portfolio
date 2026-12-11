"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { profile } from "@/data/portfolio";

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-16 overflow-hidden border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] px-6 py-24 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-3xl"
        style={{
          background:
            "radial-gradient(circle at center, hsl(142 72% 50% / 0.05) 0%, transparent 70%)",
        }}
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16"
      >
        <div className="lg:col-span-6">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--primary))]">
            {"// get in touch"}
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[hsl(var(--foreground))] sm:text-4xl"
          >
            Let&apos;s Connect &amp; Build Something
          </h2>
          <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[hsl(var(--muted))]">
            I am actively seeking engineering opportunities across AI/ML, Applied AI,
            LLM Systems, and Software Development. Reach out for technical inquiries,
            project collaborations, or recruitment discussions.
          </p>

          <div className="mt-8 space-y-5">
            <a
              href={profile.contacts.email.href}
              className="group flex items-center gap-4"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--surface))] text-[hsl(var(--primary))] transition-colors group-hover:border-[hsl(var(--primary))]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--muted))]">
                  Direct Email
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors group-hover:text-[hsl(var(--primary))]">
                  {profile.contacts.email.value}
                </p>
              </div>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="group flex items-center gap-4"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--surface))] text-[hsl(var(--primary))] transition-colors group-hover:border-[hsl(var(--primary))]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--muted))]">
                  Phone Number
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[hsl(var(--foreground))] transition-colors group-hover:text-[hsl(var(--primary))]">
                  {profile.phone}
                </p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--surface))] text-[hsl(var(--primary))]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--muted))]">
                  Location
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[hsl(var(--foreground))]">
                  Hyderabad,Telangana · {profile.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="glow-card rounded-[12px] border border-[hsl(var(--border))] bg-[hsl(var(--surface))] p-6 sm:p-8">
            <h3 className="text-xl font-bold tracking-[-0.02em] text-[hsl(var(--foreground))]">
              Professional Links
            </h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-[hsl(var(--muted))]">
              Explore all public repositories, commit histories, and technical
              details directly on GitHub, LinkedIn, or my resume.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={profile.contacts.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg bg-[hsl(var(--foreground))] px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-[hsl(var(--primary))]"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>{profile.contacts.github.value}</span>
              </a>

              <a
                href={profile.contacts.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg bg-[hsl(var(--foreground))] px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-[hsl(var(--primary))]"
              >
                <LinkedInIcon className="h-4 w-4 shrink-0" />
                <span>{profile.contacts.linkedin.value}</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
