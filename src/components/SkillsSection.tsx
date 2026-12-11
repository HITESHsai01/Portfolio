import { MotionSection } from "./MotionSection";
import { skillCategories } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <MotionSection
      id="skills"
      className="border-b border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            Technical Skills
          </h2>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Core Engineering Stack
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {skillCategories.map((group) => (
            <div
              key={group.category}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-sm text-[var(--text-primary)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
