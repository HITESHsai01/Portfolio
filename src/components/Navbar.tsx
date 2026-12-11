"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const navLinks = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Stack", href: "/#stack" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: "/resume" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const handleHashClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpen(false);
    if (pathname !== "/" || !href.startsWith("/#")) {
      return;
    }

    const id = href.slice(2);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      window.history.replaceState(null, "", `/#${id}`);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-[hsl(var(--border))] bg-[hsl(var(--background)/0.92)] backdrop-blur-[12px]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-16">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="text-[16px] font-bold tracking-[-0.03em] text-[hsl(var(--foreground))]">
            {profile.name}
          </span>
          <span className="rounded border border-[hsl(var(--primary)/0.3)] bg-[hsl(var(--primary)/0.08)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[hsl(var(--primary))]">
            AI/ML Engineer
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleHashClick(e, item.href)}
              className="text-sm font-normal text-[hsl(var(--muted))] transition-colors hover:text-[hsl(var(--foreground))]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/#contact"
            onClick={(e) => handleHashClick(e, "/#contact")}
            className="inline-flex items-center rounded-[6px] bg-[hsl(var(--primary))] px-3.5 py-2 text-[12px] font-semibold text-black transition-colors hover:bg-[hsl(var(--primary-dark))]"
          >
            Contact →
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--surface))] text-[hsl(var(--foreground))] md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] px-6 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleHashClick(e, item.href)}
                className="font-mono text-sm text-[hsl(var(--muted))] transition-colors hover:text-[hsl(var(--primary))]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={(e) => handleHashClick(e, "/#contact")}
              className="mt-2 inline-flex w-fit items-center rounded-[6px] bg-[hsl(var(--primary))] px-4 py-2 text-xs font-semibold text-black"
            >
              Contact →
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
