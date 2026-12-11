"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";

const aboutFacts = [
  `${profile.institution} · 2027`,
  `CGPA: ${profile.cgpa}`,
  "SIH 2025 Internal Finalist",
  "AI Automation Intern",
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 px-6 py-24 lg:px-16"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          className="lg:col-span-7"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--primary))]">
            {"// background"}
          </p>
          <h2
            id="about-heading"
            className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[hsl(var(--foreground))] sm:text-4xl"
          >
            About me.
          </h2>

          <div className="mt-6 space-y-4">
            {profile.aboutParagraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-[15px] font-light leading-relaxed text-[hsl(var(--muted))]"
              >
                {text}
              </p>
            ))}
            <p className="text-[15px] font-light leading-relaxed text-[hsl(var(--muted))]">
              Target roles: {profile.careerTargets.join(" · ")}.
            </p>
          </div>

          <ul
            aria-label="Key academic and engineering facts"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            {aboutFacts.map((fact) => (
              <li
                key={fact}
                className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-3 py-1.5 font-mono text-[11px] text-[hsl(var(--primary))]"
              >
                {fact}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <div className="glow-card overflow-hidden rounded-[12px] border border-[hsl(var(--border))] bg-[hsl(var(--surface))] p-4">
            <div className="overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--background))]">
              <Image
                src={profile.avatarUrl}
                alt={`${profile.name} portrait`}
                width={480}
                height={480}
                className="aspect-square w-full object-cover object-top"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] text-[hsl(var(--muted))]">
              <span>hitesh-sai.jpg</span>
              <span className="text-[hsl(var(--primary))]">
                {profile.degree}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
