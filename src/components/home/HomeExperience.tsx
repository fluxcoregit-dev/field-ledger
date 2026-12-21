"use client";

import { useMemo, useState, type ComponentType } from "react";
import {
  Bike,
  Building2,
  Car,
  Clock3,
  Cpu,
  CreditCard,
  Download,
  House,
  Receipt,
  Scale,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from "lucide-react";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { NavigationLink } from "@/components/navigation/NavigationLink";
import { calculators, type CalculatorCategory } from "@/config/calculators";
import { money } from "@/lib/format";
import { estimateFederalTax } from "@/lib/tax-2026";

const index: {
  number: string;
  title: string;
  category: CalculatorCategory;
  filter: string;
  badge: string;
  tint: string;
  hover: string;
  icon: string;
}[] = [
  {
    number: "01",
    title: "Tax & Offers",
    category: "Tax and offers",
    filter: "Tax & Offers",
    badge: "bg-emerald-600",
    tint: "bg-emerald-50",
    hover: "hover:border-emerald-500",
    icon: "text-emerald-700",
  },
  {
    number: "02",
    title: "Gig & Driving",
    category: "Driving",
    filter: "Driving",
    badge: "bg-amber-600",
    tint: "bg-amber-50",
    hover: "hover:border-amber-500",
    icon: "text-amber-700",
  },
  {
    number: "03",
    title: "Marketplaces & Fees",
    category: "Marketplaces and payments",
    filter: "Marketplaces",
    badge: "bg-blue-600",
    tint: "bg-blue-50",
    hover: "hover:border-blue-500",
    icon: "text-blue-700",
  },
  {
    number: "04",
    title: "SaaS & AI",
    category: "Business",
    filter: "SaaS & AI",
    badge: "bg-indigo-600",
    tint: "bg-indigo-50",
    hover: "hover:border-indigo-500",
    icon: "text-indigo-700",
  },
];

const filters = ["All Tools", "Tax & Offers", "Driving", "Marketplaces", "SaaS & AI"] as const;

const toolMeta: Record<string, { tag: string; icon: ComponentType<{ className?: string }> }> = {
  "freelance-self-employment-tax": { tag: "US 2026 Tax", icon: Receipt },
  "1099-vs-w2": { tag: "Offer compare", icon: Scale },
  "s-corp-salary-savings": { tag: "US 2026 Tax", icon: Building2 },
  "freelance-hourly-rate": { tag: "Rate setting", icon: Clock3 },
  "rideshare-doordash-net-pay": { tag: "Gig driving", icon: Car },
  "doordash-driver-net": { tag: "Delivery", icon: Bike },
  "etsy-seller-profit": { tag: "E-Commerce", icon: ShoppingBag },
  "etsy-digital-product-fees": { tag: "E-Commerce", icon: Download },
  "app-store-net-revenue": { tag: "App Store", icon: Smartphone },
  "stripe-vs-paypal-fees": { tag: "Payments", icon: CreditCard },
  "saas-churn-mrr": { tag: "SaaS", icon: TrendingUp },
  "airbnb-roi": { tag: "Short-term rental", icon: House },
  "openai-vs-claude-api-cost": { tag: "AI / Dev", icon: Cpu },
};

const scenarios = [
  {
    title: "1099 vs W-2: $120k Offer",
    persona: "A designer comparing a $90k W-2 salary with a $120k contract.",
    href: "/calculators/1099-vs-w2?salary=90000&contract=120000&benefits=12000&expenses=6000",
    accent: "border-t-emerald-500",
  },
  {
    title: "Etsy Digital Download: $12 Sale",
    persona: "A printable seller pricing one $12 download after Etsy fees.",
    href: "/calculators/etsy-digital-product-fees?price=12&quantity=120",
    accent: "border-t-blue-500",
  },
  {
    title: "OpenAI vs Claude: 5M Tokens",
    persona: "A developer sending 5 million tokens through two model APIs.",
    href: "/calculators/openai-vs-claude-api-cost?requests=1000&input=4000&output=1000",
    accent: "border-t-indigo-500",
  },
  {
    title: "S-Corp Savings: $140k Profit",
    persona: "A sole owner testing a $70k salary against $140k of profit.",
    href: "/calculators/s-corp-salary-savings?profit=140000&salary=70000",
    accent: "border-t-amber-500",
  },
];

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
  const allLabel = `All ${calculators.length} Tools`;

  return (
    <div>
      <section className="fintech-hero text-stone-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] lg:items-end lg:py-14">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] text-emerald-200/80">United States · tax year 2026</p>
            <h1 className="mt-3 max-w-xl font-serif text-4xl font-medium leading-[1.1] tracking-[-0.025em] text-white md:text-5xl">
              Precision money calculators for <span className="text-emerald-300">independent work.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-stone-200">
              Estimate take-home pay, driver net, marketplace fees, and SaaS math on the same page you enter the numbers.
            </p>
            <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter calculators">
              {filters.map((item) => {
                const selected = filter === item;
                const label = item === "All Tools" ? allLabel : item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(item)}
                    className={`inline-flex min-h-10 items-center rounded-full border px-3 text-sm backdrop-blur-md transition-transform active:scale-[0.98] ${
                      selected
                        ? "border-white/30 bg-white/15 text-white"
                        : "border-white/15 bg-white/5 text-stone-200 hover:border-white/30 hover:bg-white/10"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <aside className="rounded-xl border border-white/15 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-md">
            <p className="font-sans text-sm font-semibold leading-[1.4] text-emerald-100">Quick 2026 Take-Home Preview</p>
            <p className="mt-1 text-sm text-stone-300">Single filer, QBI applied, no W-2 wages, no state tax.</p>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <span className="text-sm text-stone-300">Annual revenue</span>
              <span className="font-mono text-[15px] font-medium leading-none tabular-nums text-white">{money(revenue)}</span>
            </div>
            <input
              type="range"
              min={40000}
              max={250000}
              step={1000}
              value={revenue}
              onChange={(event) => setRevenue(Number(event.target.value))}
              aria-label="Annual revenue"
              className="fintech-slider mt-2 h-11 w-full"
            />
            <div className="mt-2 flex justify-between font-mono text-[15px] font-medium leading-none tabular-nums text-stone-400">
              <span>$40,000</span>
              <span>$250,000</span>
            </div>
            <p className="mt-4 text-sm text-stone-300">Estimated take-home</p>
            <p className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-emerald-300 md:text-4xl">
              <AnimatedCurrency value={takeHome} />
            </p>
            <div className="mt-4 grid gap-2 border-t border-white/10 pt-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-stone-300">Estimated 2026 tax</span>
                <AnimatedCurrency value={preview.totalTax} digits={2} className="text-[15px] font-medium leading-none text-white" />
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-stone-300">Self-employment tax</span>
                <AnimatedCurrency value={preview.se.seTax + preview.se.additionalMedicare} digits={2} className="text-[15px] font-medium leading-none text-white" />
              </div>
            </div>
            <NavigationLink
              href={`/calculators/freelance-self-employment-tax?profit=${revenue}`}
              label="Freelance SE tax"
              className="mt-5 inline-flex min-h-10 items-center rounded-md bg-emerald-400 px-3 text-sm font-medium text-stone-950 shadow-[0_0_24px_rgba(52,211,153,0.35)] transition-colors hover:bg-emerald-300 active:scale-[0.98]"
            >
              Open the full calculator
            </NavigationLink>
          </aside>
        </div>
      </section>

      <section className="bg-[#FAF9F6]">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="font-sans text-xl font-semibold leading-[1.3] tracking-[-0.015em] md:text-[22px]">Popular 2026 Scenarios</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scenarios.map((scenario) => (
              <NavigationLink
                key={scenario.title}
                href={scenario.href}
                label={scenario.title}
                className={`rounded-xl border border-stone-200 border-t-2 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${scenario.accent}`}
              >
                <span className="block font-sans text-sm font-semibold leading-[1.4]">{scenario.title}</span>
                <span className="mt-2 block font-sans text-base font-normal leading-[1.65] text-stone-700">{scenario.persona}</span>
              </NavigationLink>
            ))}
          </div>
        </div>
      </section>

      <div id="calculators" className="mx-auto max-w-6xl px-4 pb-4">
        {visible.map((group) => (
          <section key={group.category} className="grid gap-6 py-8 lg:grid-cols-[220px_minmax(0,1fr)]">
            <h2 className="font-sans text-xl font-semibold leading-[1.3] tracking-[-0.015em] md:text-[22px] lg:sticky lg:top-6 lg:self-start">
              <span className={`mb-3 inline-flex size-8 items-center justify-center rounded-md font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] text-white ${group.badge}`}>
                {group.number}
              </span>
              <span className="block">{group.title}</span>
            </h2>
            <div className="grid gap-3">
              {calculators
                .filter((item) => item.category === group.category)
                .map((item) => {
                  const meta = toolMeta[item.slug];
                  const Icon = meta?.icon ?? Receipt;
                  return (
                    <NavigationLink
                      key={item.slug}
                      href={`/calculators/${item.slug}`}
                      label={item.shortTitle}
                      className={`tool-card group flex items-start gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${group.hover}`}
                    >
                      <span className={`mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-md ${group.tint}`}>
                        <Icon className={`size-5 ${group.icon}`} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-sans text-sm font-semibold leading-[1.4]">{item.title}</span>
                        <span className={`mt-2 inline-block rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] ${group.tint} ${group.icon}`}>
                          {meta?.tag ?? item.audience}
                        </span>
                        <span className="mt-2 block font-sans text-base font-normal leading-[1.65] text-stone-700">{item.description}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="tool-arrow mt-1 shrink-0 text-lg text-stone-500"
                      >
                        ↗
                      </span>
                    </NavigationLink>
                  );
                })}
            </div>
          </section>
        ))}
        <section className="mt-4 max-w-3xl border-t border-stone-200 py-8">
          <h2 className="font-sans text-xl font-semibold leading-[1.3] tracking-[-0.015em] md:text-[22px]">How to use these pages</h2>
          <p className="mt-3 font-sans text-base font-normal leading-[1.65] text-stone-700">
            Enter your own numbers. The result updates in the browser and is not saved. Read the explanation under the calculator before you treat a figure as a filing amount, a purchase decision, or a price. Tax pages use 2026 federal figures, including the $184,500 Social Security wage base and the July 1 mileage-rate change. They are estimates, not advice.
          </p>
        </section>
      </div>
    </div>
  );
}
