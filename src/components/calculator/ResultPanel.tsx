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
  const [dock, setDock] = useState({ kicker: "", hero: "" });
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const sync = () => {
      setDock({
        kicker: panel.querySelector("[data-result-kicker]")?.textContent?.trim() ?? "",
        hero: panel.querySelector("[data-result-hero]")?.textContent?.trim() ?? "",
      });
    };
    sync();

    const mutations = new MutationObserver(sync);
    mutations.observe(panel, { subtree: true, childList: true, characterData: true });

    const narrow = window.matchMedia("(max-width: 1023px)");
    const hero = panel.querySelector("[data-result-hero]");
    const updateDock = (heroVisible: boolean) => {
      setShowDock(narrow.matches && !heroVisible && Boolean(hero));
    };
    const visibility = new IntersectionObserver(
      ([entry]) => updateDock(entry.isIntersecting),
      { threshold: 0.6, rootMargin: "0px 0px -80px 0px" },
    );
    if (hero) visibility.observe(hero);
    const onViewport = () => {
      const box = hero?.getBoundingClientRect();
      updateDock(Boolean(box && box.top >= 0 && box.bottom <= window.innerHeight - 80));
    };
    narrow.addEventListener("change", onViewport);

    return () => {
      mutations.disconnect();
      visibility.disconnect();
      narrow.removeEventListener("change", onViewport);
    };
  }, []);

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
      {showDock && dock.hero ? (
        <button
          type="button"
          onClick={() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-300 bg-white/95 px-4 py-3 text-left shadow-[0_-8px_24px_rgb(20_20_19_/_0.08)] backdrop-blur-md lg:hidden"
          style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
        >
          <span className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <span className="min-w-0">
              <span className="block truncate font-sans text-xs font-semibold leading-[1.4] text-muted-foreground">{dock.kicker || "Result"}</span>
              <span className="mt-0.5 block truncate font-mono text-xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#141413]">{dock.hero}</span>
            </span>
            <span className="shrink-0 rounded-md border border-stone-300 px-2.5 py-2 font-sans text-xs font-semibold text-foreground">See details</span>
          </span>
        </button>
      ) : null}
    </aside>
  );
}
