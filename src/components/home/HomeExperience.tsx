"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { calculators, type CalculatorCategory } from "@/config/calculators";
import { money } from "@/lib/format";
import { estimateFederalTax } from "@/lib/tax-2026";

const index: { number: string; title: string; category: CalculatorCategory; filter: string }[] = [
  { number: "01", title: "Tax & Offers", category: "Tax and offers", filter: "Tax & Offers" },
  { number: "02", title: "Gig & Driving", category: "Driving", filter: "Driving" },
  { number: "03", title: "Marketplaces & Fees", category: "Marketplaces and payments", filter: "Marketplaces" },
  { number: "04", title: "SaaS & AI", category: "Business", filter: "SaaS & AI" },
];

const filters = ["All Tools", "Tax & Offers", "Driving", "Marketplaces", "SaaS & AI"] as const;

export function HomeExperience() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Tools");
  const [revenue, setRevenue] = useState(80000);

  const preview = useMemo(
    () =>
      estimateFederalTax({
        filingStatus: "single",
        netProfit: revenue,
        applyQbi: true,
        materiallyParticipates: true,
      }),
    [revenue],
  );
  const takeHome = Math.max(0, revenue - preview.totalTax);

  const visible = index.filter((group) => filter === "All Tools" || group.filter === filter);

  return (
    <div>
      <section className="ledger-hero border-b border-stone-200">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:items-end lg:py-14">
          <div>
            <p className="text-sm font-medium tracking-wide text-stone-600 uppercase">United States · tax year 2026</p>
            <h1 className="mt-3 max-w-xl font-heading text-4xl leading-tight sm:text-5xl">
              Precision money calculators for independent work.
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-muted-foreground">
              Estimate take-home pay, driver net, marketplace fees, and SaaS math on the same page you enter the numbers.
            </p>
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter calculators">
              {filters.map((item) => {
                const selected = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(item)}
                    className={`rounded-md border px-3 py-1.5 text-sm transition-transform active:scale-[0.98] ${
                      selected
                        ? "border-stone-900 bg-stone-900 text-white"
                        : "border-stone-300 bg-white text-stone-700 hover:border-stone-900"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="rounded-md border border-stone-300 bg-white p-5">
            <p className="text-sm text-muted-foreground">Quick 2026 Take-Home Preview</p>
            <p className="mt-1 text-sm text-muted-foreground">Single filer, QBI applied, no W-2 wages, no state tax.</p>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <span className="text-sm text-muted-foreground">Annual revenue</span>
              <span className="font-mono text-sm tabular-nums">{money(revenue)}</span>
            </div>
            <input
              type="range"
              min={40000}
              max={250000}
              step={1000}
              value={revenue}
              onChange={(event) => setRevenue(Number(event.target.value))}
              aria-label="Annual revenue"
              className="mt-2 h-11 w-full accent-stone-900"
            />
            <div className="mt-2 flex justify-between font-mono text-[11px] tabular-nums text-stone-500">
              <span>$40,000</span>
              <span>$250,000</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Estimated take-home</p>
            <p className="text-4xl font-semibold text-[#0F5132]">
              <AnimatedCurrency value={takeHome} />
            </p>
            <div className="mt-4 grid gap-2 border-t border-stone-200 pt-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Estimated 2026 tax</span>
                <AnimatedCurrency value={preview.totalTax} digits={2} className="text-sm" />
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-muted-foreground">Self-employment tax</span>
                <AnimatedCurrency value={preview.se.seTax + preview.se.additionalMedicare} digits={2} className="text-sm" />
              </div>
            </div>
            <Link
              href="/calculators/freelance-self-employment-tax"
              className="mt-5 inline-flex min-h-10 items-center rounded-md border border-stone-900 bg-stone-900 px-3 text-sm font-medium text-white transition-transform active:scale-[0.98]"
            >
              Open the full calculator
            </Link>
          </aside>
        </div>
      </section>

      <div id="calculators" className="mx-auto max-w-6xl px-4">
        {visible.map((group) => (
          <section key={group.category} className="grid gap-6 border-t border-stone-200 py-8 lg:grid-cols-[220px_minmax(0,1fr)]">
            <h2 className="font-heading text-2xl leading-tight lg:sticky lg:top-6 lg:self-start">
              <span className="font-mono text-sm tabular-nums text-stone-500">{group.number}</span>
              {" / "}
              {group.title}
            </h2>
            <div>
              {calculators
                .filter((item) => item.category === group.category)
                .map((item) => (
                  <Link
                    key={item.slug}
                    href={`/calculators/${item.slug}`}
                    className="group flex items-start justify-between gap-4 border-b border-l-2 border-b-stone-200 border-l-transparent px-2 py-4 transition-colors hover:border-l-stone-900 hover:bg-stone-100/70"
                  >
                    <span>
                      <span className="block font-heading text-2xl leading-tight">{item.title}</span>
                      <span className="mt-2 inline-block rounded-md border border-stone-300 bg-[#f3f2ee] px-2 py-0.5 text-xs text-stone-700">
                        {item.audience}
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-muted-foreground">{item.description}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-1 shrink-0 text-lg text-stone-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </Link>
                ))}
            </div>
          </section>
        ))}
        <section className="mt-4 max-w-3xl border-t border-stone-200 py-8">
          <h2 className="font-heading text-3xl">How to use these pages</h2>
          <p className="mt-3 leading-7 text-muted-foreground">
            Enter your own numbers. The result updates in the browser and is not saved. Read the explanation under the calculator before you treat a figure as a filing amount, a purchase decision, or a price. Tax pages use 2026 federal figures, including the $184,500 Social Security wage base and the July 1 mileage-rate change. They are estimates, not advice.
          </p>
        </section>
      </div>
    </div>
  );
}
