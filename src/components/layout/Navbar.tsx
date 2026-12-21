"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { FieldLedgerLogo } from "@/components/brand/FieldLedgerLogo";
import { useNavigationProgress } from "@/components/navigation/NavigationProgressProvider";
import { calculators } from "@/config/calculators";
import { categoryStyle } from "@/lib/category-style";

export function Navbar() {
  const pathname = usePathname();
  const { navigateTo, isPending, pendingLabel } = useNavigationProgress();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const activeSlug = pathname.startsWith("/calculators/") ? pathname.slice("/calculators/".length) : "";
  const routeSlug = calculators.some((item) => item.slug === activeSlug) ? activeSlug : "";
  const [open, setOpen] = useState(false);
  const selected = calculators.find((item) => item.slug === routeSlug);
  const triggerLabel = isPending && pendingLabel ? pendingLabel : selected ? selected.shortTitle : "All calculators";

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    }

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  function choose(slug: string) {
    const next = calculators.find((item) => item.slug === slug);
    setOpen(false);
    navigateTo(slug ? `/calculators/${slug}` : "/", next?.shortTitle ?? "All calculators");
  }

  return (
    <header className="border-b border-stone-300 bg-white">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 py-3 md:h-16 md:py-0">
        <Link href="/" aria-label="FieldLedger home" className="inline-flex min-h-10 items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-stone-900/30">
          <FieldLedgerLogo showAxiom />
        </Link>
        <nav className="flex min-w-0 items-center gap-x-3 text-sm sm:gap-x-4">
          <div ref={rootRef} className="relative">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label="Open a calculator"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 max-w-[9.5rem] items-center gap-2 rounded-md border border-stone-300 bg-card px-2.5 text-sm outline-none focus-visible:border-stone-900 sm:max-w-[16rem]"
            >
              {selected && !isPending ? <span className={`size-2 shrink-0 rounded-full ${categoryStyle[selected.category].dot}`} /> : null}
              <span className="truncate">{triggerLabel}</span>
              {isPending ? (
                <LoaderCircle className="size-3.5 shrink-0 animate-spin text-emerald-700" aria-hidden="true" />
              ) : (
                <ChevronDown className="size-3.5 shrink-0 text-stone-500" aria-hidden="true" />
              )}
              <kbd className="ml-1 hidden rounded border border-stone-300 px-1 font-mono text-[10px] font-semibold leading-4 text-stone-500 sm:inline">
                /
              </kbd>
            </button>
            {open ? (
              <div className="absolute right-0 z-40 mt-2 w-64 overflow-hidden rounded-md border border-stone-300 bg-white shadow-lg">
              <ul
                id={menuId}
                role="listbox"
                aria-label="Calculators"
                className="max-h-80 overflow-auto py-1"
              >
                <li>
                  <button
                    type="button"
                    role="option"
                      aria-selected={routeSlug === ""}
                    onClick={() => choose("")}
                    className="flex min-h-10 w-full items-center px-3 py-2 text-left text-sm hover:bg-stone-50"
                  >
                    All calculators
                  </button>
                </li>
                {calculators.map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={routeSlug === item.slug}
                      onClick={() => choose(item.slug)}
                      className={`flex min-h-10 w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-stone-50 ${
                        routeSlug === item.slug ? "bg-stone-50 font-medium" : ""
                      }`}
                    >
                      <span className={`size-2 shrink-0 rounded-full ${categoryStyle[item.category].dot}`} />
                      <span className="truncate">{item.shortTitle}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="border-t border-stone-200 py-1 sm:hidden">
                <Link href="/methodology" className="flex min-h-10 items-center px-3 py-2 text-sm hover:bg-stone-50" onClick={() => setOpen(false)}>
                  Methodology
                </Link>
                <Link href="/about" className="flex min-h-10 items-center px-3 py-2 text-sm hover:bg-stone-50" onClick={() => setOpen(false)}>
                  About
                </Link>
              </div>
              </div>
            ) : null}
          </div>
          <Link href="/methodology" className="hidden min-h-10 items-center hover:text-primary sm:inline-flex">
            Methodology
          </Link>
          <Link href="/about" className="hidden min-h-10 items-center hover:text-primary sm:inline-flex">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
