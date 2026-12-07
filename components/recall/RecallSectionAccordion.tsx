"use client";

import { useState, type ReactNode } from "react";

export function RecallSectionAccordion({
  title,
  dueCount,
  children
}: {
  title: string;
  dueCount: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const headerStyle = {
    backgroundColor: "var(--recall-section-background)",
    borderColor: "var(--recall-section-border)",
    color: "var(--color-foreground)"
  };
  const secondaryStyle = { color: "var(--color-muted)" };

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(value => !value)}
        className="mb-3 flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors"
        style={headerStyle}
      >
        <span className="recall-section-title text-lg font-semibold" style={headerStyle}>{title}</span>
        <span className="flex items-center gap-3">
          <span className="recall-section-count text-xs" style={secondaryStyle}>{dueCount} due</span>
          <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`} style={secondaryStyle}>⌄</span>
        </span>
      </button>
      {open ? <div className="pb-2">{children}</div> : null}
    </div>
  );
}
