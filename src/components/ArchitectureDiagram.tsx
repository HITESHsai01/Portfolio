import { ArrowRight } from "lucide-react";
import type { ArchitectureStep } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  steps: ArchitectureStep[];
}

export function ArchitectureDiagram({ steps }: ArchitectureDiagramProps) {
  return (
    <div
      role="region"
      aria-label="System architecture pipeline"
      className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
          System Pipeline
        </span>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          {steps.length} stages
        </span>
      </div>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.stage}
            className="relative flex flex-col justify-between rounded-md border border-[var(--border)] bg-[var(--bg)] p-3.5"
          >
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-mono text-xs font-medium text-[var(--accent)]">
                  {step.stage}
                </span>
                {index < steps.length - 1 && (
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                {step.component}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
