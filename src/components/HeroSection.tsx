"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";

const heroPills = ["Python", "PyTorch", "Next.js", "FastAPI", "PostgreSQL"];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="flex min-h-screen items-center border-b border-[hsl(var(--border))] px-6 pb-20 pt-28 lg:px-16"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          className="lg:col-span-7"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--primary)/0.3)] bg-[hsl(var(--surface))] px-3 py-1 font-mono text-[11px] text-[hsl(var(--primary))]">
            <span>VIT BHOPAL · CSE (AI/ML) · 2027</span>
            <span className="typing-cursor" aria-hidden="true">
              |
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 text-[clamp(44px,6.2vw,84px)] font-extrabold leading-[0.94] tracking-[-0.04em] text-[hsl(var(--foreground))]"
          >
            Building practical
            <br />
            AI systems.
            <span
              className="typing-cursor ml-1 text-[hsl(var(--primary))]"
              aria-hidden="true"
            >
              |
            </span>
          </h1>

          <p className="mt-6 max-w-[460px] text-[16px] font-light leading-relaxed text-[hsl(var(--muted))]">
            {profile.headline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center rounded-[6px] bg-[hsl(var(--primary))] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[hsl(var(--primary-dark))]"
            >
              View projects →
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center rounded-[6px] border border-[hsl(var(--border))] bg-transparent px-5 py-3 text-sm font-medium text-[hsl(var(--foreground))] transition-colors hover:border-[hsl(var(--primary))]"
            >
              View Resume
            </Link>
          </div>

          <ul
            aria-label="Core technologies"
            className="mt-8 flex flex-wrap gap-2"
          >
            {heroPills.map((tech) => (
              <li
                key={tech}
                className="rounded border border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-2.5 py-1 font-mono text-[10px] text-[hsl(var(--primary))]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mx-auto w-[85%] max-w-md lg:col-span-5 lg:w-full">
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }
            style={{
              filter: "drop-shadow(0 0 40px hsl(142 72% 50% / 0.15))",
            }}
            className="rounded-[8px] border border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-6 py-5 font-mono text-[13px] leading-relaxed"
          >
            <div className="mb-4 flex items-center gap-1.5 border-b border-[hsl(var(--border))] pb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#333]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#333]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#333]" />
              <span className="ml-2 text-[11px] text-[hsl(var(--muted))]">
                hitesh.config.ts
              </span>
            </div>
            <code>
              <span style={{ color: "#6b6b6b" }}>{"// applied AI & systems"}</span>
              <br />
              <span style={{ color: "#22d472" }}>const</span>{" "}
              <span style={{ color: "#f2f2f2" }}>hitesh</span> = {"{"}
              <br />
              {"  "}role:{" "}
              <span style={{ color: "#22d472" }}>&quot;AI/ML Engineer&quot;</span>,
              <br />
              {"  "}focus: [
              <span style={{ color: "#22d472" }}>&quot;LLMs&quot;</span>,{" "}
              <span style={{ color: "#22d472" }}>&quot;CV&quot;</span>,{" "}
              <span style={{ color: "#22d472" }}>&quot;RL&quot;</span>],
              <br />
              {"  "}grad: <span style={{ color: "#22d472" }}>2027</span>
              <br />
              {"}"}
            </code>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
