"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Brain, Database, Layers, Sparkles } from "lucide-react";

const capabilityCards = [
  {
    title: "AI & Deep Learning",
    description:
      "Image classification and radiographic grading with Xception and Grad-CAM explainability, alongside Double Dueling DQN reinforcement learning agents in PyTorch.",
    icon: Brain,
    skills: [
      "PyTorch",
      "Machine Learning",
      "Deep Learning (CNNs)",
      "Reinforcement Learning",
      "Neural Networks",
    ],
  },
  {
    title: "LLM Systems & Automation",
    description:
      "Policy-aware SQL auditing with AST analysis and Gemini or local Ollama models, RAG fundamentals, and OCR pipelines powered by Gemini Vision API.",
    icon: Sparkles,
    skills: [
      "Generative AI",
      "LLM Applications",
      "Local LLMs",
      "RAG",
      "NLP",
      "Claude Code",
    ],
  },
  {
    title: "Data & Backend Systems",
    description:
      "Relational schema modeling, ETL fundamentals, and REST control planes with SSRF validation, OAuth 2.0 authentication, and structured data processing.",
    icon: Database,
    skills: [
      "Python",
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "FastAPI",
      "Node.js",
      "Prisma",
      "Drizzle ORM",
    ],
  },
  {
    title: "Frontend & Engineering Tools",
    description:
      "Interactive screening UIs, real-time monitoring dashboards, and geospatial web apps with React, Next.js, and Streamlit, backed by Git workflows.",
    icon: Layers,
    skills: [
      "React",
      "Next.js",
      "JavaScript",
      "Streamlit",
      "Pandas",
      "Java (Beginner)",
      "C++ (Beginner)",
      "Git",
      "GitHub",
    ],
  },
];

export function TechStackSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="scroll-mt-16 border-y border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-6 py-24 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[hsl(var(--primary))]">
          Engineering Architecture & Tech Stacks
        </p>
        <h2
          id="stack-heading"
          className="mt-2 text-3xl font-extrabold tracking-[-0.04em] text-[hsl(var(--foreground))] sm:text-4xl"
        >
          Core Engineering Capabilities
        </h2>
        <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-[hsl(var(--muted))]">
          Balanced technical capabilities across machine learning, LLM systems,
          data pipelines, and full-stack software engineering.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilityCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                className="glow-card flex flex-col justify-between rounded-[12px] border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[hsl(var(--primary)/0.25)] bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-base font-bold tracking-[-0.02em] text-[hsl(var(--foreground))]">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-xs font-light leading-relaxed text-[hsl(var(--muted))]">
                    {card.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {card.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded border border-[hsl(var(--border))] bg-[hsl(var(--surface))] px-2 py-1 font-mono text-[10px] text-[hsl(var(--foreground))]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
