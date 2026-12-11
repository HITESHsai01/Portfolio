import { Award, CheckCircle2, ExternalLink } from "lucide-react";
import { MotionSection } from "./MotionSection";
import { certifications } from "@/data/portfolio";

export function CertificationsSection() {
  return (
    <MotionSection id="certifications" className="py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-10">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            Credentials
          </h2>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Certifications &amp; Achievements
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((item) => (
            <article
              key={`${item.issuer}-${item.name}`}
              className="flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent)]">
                    {item.type === "Achievement" ? (
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {item.type}
                  </span>
                  {item.date && (
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {item.date}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {item.issuer}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
                {item.credentialId ? (
                  <span className="font-mono">ID: {item.credentialId}</span>
                ) : (
                  <span>{item.note ?? "Verified credential"}</span>
                )}
                {item.verificationUrl && (
                  <a
                    href={item.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    Verify credential
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
