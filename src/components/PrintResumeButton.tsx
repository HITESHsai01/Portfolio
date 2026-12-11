"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-md bg-[var(--text-primary)] px-3.5 py-2 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print / Save as PDF
    </button>
  );
}
