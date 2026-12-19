import Link from "next/link";
import { calculators, type CalculatorCategory } from "@/config/calculators";

const index: { number: string; title: string; category: CalculatorCategory }[] = [
  { number: "01", title: "Tax & Offers", category: "Tax and offers" },
  { number: "02", title: "Gig & Driving", category: "Driving" },
  { number: "03", title: "Marketplaces & Fees", category: "Marketplaces and payments" },
  { number: "04", title: "SaaS & AI", category: "Business" },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <p className="text-sm font-medium tracking-wide text-stone-600 uppercase">United States · tax year 2026 figures where tax is involved</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight sm:text-5xl">
        Calculators for the money questions general finance sites skip.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
        Pick a calculator, enter your numbers, and read the result on the same page.
      </p>
      <div id="calculators" className="mt-12">
        {index.map((group) => (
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
                    className="flex items-start justify-between gap-4 border-b border-stone-200 px-2 py-4 transition-colors hover:bg-stone-100/70"
                  >
                    <span>
                      <span className="block font-heading text-2xl leading-tight">{item.title}</span>
                      <span className="mt-2 inline-block rounded-md border border-stone-300 bg-[#f3f2ee] px-2 py-0.5 text-xs text-stone-700">
                        {item.audience}
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-muted-foreground">{item.description}</span>
                    </span>
                    <span aria-hidden="true" className="mt-1 shrink-0 text-lg text-stone-500">
                      ↗
                    </span>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
      <section className="mt-4 max-w-3xl border-t border-stone-200 pt-8">
        <h2 className="font-heading text-3xl">How to use these pages</h2>
        <p className="mt-3 leading-7 text-muted-foreground">
          Enter your own numbers. The result updates in the browser and is not saved. Read the explanation under the calculator before you treat a figure as a filing amount, a purchase decision, or a price. Tax pages use 2026 federal figures, including the $184,500 Social Security wage base and the July 1 mileage-rate change. They are estimates, not advice.
        </p>
      </section>
    </div>
  );
}
