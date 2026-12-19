"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function fieldValue(control: Element | null): string {
  if (!control) return "";
  if (control instanceof HTMLSelectElement) {
    return control.selectedOptions[0]?.textContent?.trim() ?? control.value;
  }
  if (control instanceof HTMLInputElement) {
    if (control.type === "range") return "";
    const marks = [...(control.parentElement?.querySelectorAll("span") ?? [])].map((node) => node.textContent?.trim() ?? "");
    const value = control.value.trim();
    if (!value) return "—";
    if (marks.includes("$")) return `$${value}`;
    const suffix = marks.find((mark) => mark && mark !== "$");
    if (suffix) return `${value} ${suffix}`;
    return value;
  }
  return "";
}

function collectSummary(panel: HTMLElement): string {
  const root = panel.closest("[data-calculator]") ?? panel.parentElement;
  const lines = ["FieldLedger summary", ""];
  const form = root?.querySelector("form");
  if (form) {
    lines.push("Inputs");
    form.querySelectorAll("label").forEach((label) => {
      const id = label.getAttribute("for");
      const control = id ? form.querySelector(`#${CSS.escape(id)}`) : label.querySelector("input, select");
      const value = fieldValue(control);
      if (!value) return;
      lines.push(`${label.textContent?.trim()}: ${value}`);
    });
    lines.push("");
  }

  lines.push("Results");
  const heading = panel.querySelector("[data-result-kicker]")?.textContent?.trim();
  const hero = panel.querySelector("[data-result-hero]")?.textContent?.trim();
  if (heading && hero) lines.push(`${heading}: ${hero}`);
  panel.querySelectorAll("[data-result-row]").forEach((row) => {
    const label = row.querySelector("[data-result-label]")?.textContent?.trim();
    const value = row.querySelector("[data-result-value]")?.textContent?.trim();
    if (label && value) lines.push(`${label}: ${value}`);
  });
  return lines.join("\n");
}

export function ResultPanel({
  children,
  positive = false,
  badge,
}: {
  children: ReactNode;
  positive?: boolean;
  badge?: string;
}) {
  const panelRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copySummary() {
    const panel = panelRef.current;
    if (!panel) return;
    try {
      await navigator.clipboard.writeText(collectSummary(panel));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <aside
      ref={panelRef}
      className={`relative rounded-md border bg-white p-5 transition-[border-color,box-shadow] duration-300 sm:p-6 ${
        positive ? "ledger-win-pulse border-[#0F5132]" : "border-stone-300"
      }`}
    >
      {positive && badge ? (
        <p className="mb-3 inline-flex items-center rounded-md border border-[#0F5132]/30 bg-[#0F5132]/5 px-2 py-1 font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] text-[#0F5132]">
          ✓ {badge}
        </p>
      ) : null}
      {children}
      <div className="relative mt-8">
        <button
          type="button"
          onClick={copySummary}
          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-medium text-foreground transition-transform active:scale-[0.98]"
        >
          {copied ? (
            <span aria-hidden="true" className="font-mono text-[#0F5132]">
              ✓
            </span>
          ) : (
            <span aria-hidden="true" className="font-mono text-stone-500">
              ⎘
            </span>
          )}
          Copy Summary
        </button>
        {copied ? (
          <span className="absolute -top-7 left-0 rounded-md border border-[#0F5132]/30 bg-white px-2 py-0.5 text-xs font-medium text-[#0F5132]">
            Copied
          </span>
        ) : null}
      </div>
    </aside>
  );
}
