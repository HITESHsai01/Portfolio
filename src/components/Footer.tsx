import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { profile } from "@/data/portfolio";

export function Footer() {
  const { contacts } = profile;

  return (
    <footer className="no-print border-t border-[hsl(var(--border))] bg-[hsl(0_0%_3%)] px-6 pb-6 pt-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-[hsl(var(--foreground))]">
              {profile.name}
            </p>
            <p className="mt-1 font-mono text-[10px] text-[hsl(var(--muted))]">
              {profile.roleLine} · {profile.institution} ({profile.graduationYear})
            </p>
          </div>

          <div className="flex items-center gap-5 text-[hsl(var(--muted))]">
            <a
              href={contacts.github.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-[hsl(var(--primary))]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={contacts.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-[hsl(var(--primary))]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={contacts.email.href}
              aria-label="Email"
              className="transition-colors hover:text-[hsl(var(--primary))]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[hsl(var(--border))] pt-6">
          <p className="font-mono text-[10px] text-[hsl(var(--muted))]">
            © 2026 {profile.name}. Built with Next.js &amp; TypeScript.
          </p>
        </div>
      </div>
    </footer>
  );
}
