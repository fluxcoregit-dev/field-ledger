import Link from "next/link";
import { calculatorCategories, calculators } from "@/config/calculators";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <p className="text-sm font-medium tracking-wide text-primary uppercase">United States · tax year 2026 figures where tax is involved</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight sm:text-5xl">
        Calculators for the money questions general finance sites skip.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
        Pick a calculator, enter your numbers, and read the result on the same page.
      </p>
      <div id="calculators" className="mt-10 grid gap-10">
        {calculatorCategories.map((category) => (
          <section key={category}>
            <h2 className="font-heading text-3xl">{category}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {calculators
                .filter((item) => item.category === category)
                .map((item) => (
                  <Link
                    key={item.slug}
                    href={`/calculators/${item.slug}`}
                    className="relative rounded-2xl border border-border bg-card p-5 transition-colors hover:border-stone-400"
                  >
                    <span aria-hidden="true" className="absolute top-4 right-4 text-lg leading-none text-muted-foreground">
                      →
                    </span>
                    <p className="pr-8 text-xs font-medium tracking-wide text-primary uppercase">{item.audience}</p>
                    <h3 className="mt-2 font-heading text-2xl">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
      <section className="mt-12 max-w-3xl">
        <h2 className="font-heading text-3xl">How to use these pages</h2>
        <p className="mt-3 leading-7 text-muted-foreground">
          Enter your own numbers. The result updates in the browser and is not saved. Read the explanation under the calculator before you treat a figure as a filing amount, a purchase decision, or a price. Tax pages use 2026 federal figures, including the $184,500 Social Security wage base and the July 1 mileage-rate change. They are estimates, not advice.
        </p>
      </section>
    </div>
  );
}
