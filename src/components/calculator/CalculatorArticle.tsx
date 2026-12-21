import type { Metadata } from "next";
import Link from "next/link";
import { NavigationLink } from "@/components/navigation/NavigationLink";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { CalculatorShell } from "@/components/calculator/CalculatorShell";
import { FaqAccordion } from "@/components/calculator/FaqAccordion";
import { FinancialDisclaimer } from "@/components/calculator/FinancialDisclaimer";
import { GuideSection } from "@/components/calculator/GuideSection";
import { CalculatorJsonLd } from "@/components/calculator/CalculatorJsonLd";
import { CalculatorFor } from "@/components/calculators/registry";
import { getCalculator, relatedCalculators } from "@/config/calculators";
import { categoryStyle } from "@/lib/category-style";
import { getGuide } from "@/lib/guides";

export function calculatorMetadata(slug: string): Metadata {
  const calculator = getCalculator(slug);
  if (!calculator) return { title: "Calculator" };
  const path = `/calculators/${calculator.slug}`;
  return {
    title: { absolute: calculator.seoTitle },
    description: calculator.metaDescription,
    keywords: [calculator.primaryKeyword, ...calculator.secondaryKeywords],
    alternates: { canonical: path },
    openGraph: {
      title: calculator.seoTitle,
      description: calculator.metaDescription,
      url: path,
      type: "website",
      siteName: "FieldLedger",
    },
    twitter: {
      card: "summary",
      title: calculator.seoTitle,
      description: calculator.metaDescription,
    },
  };
}

export function CalculatorArticle({ slug }: { slug: string }) {
  const calculator = getCalculator(slug);
  const guide = getGuide(slug);
  if (!calculator || !guide) notFound();
  const category = categoryStyle[calculator.category];

  return (
    <article className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      <CalculatorJsonLd calculator={calculator} guide={guide} />
      <div className="h-[3px] w-full rounded-full" style={{ backgroundColor: category.accent }} />
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <p className="font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] text-muted-foreground">
          <Link href="/" className="inline-flex min-h-10 items-center hover:text-primary">
            All Calculators
          </Link>{" "}
          / {category.label}
        </p>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] ${category.pill}`}>
          <span className={`size-1.5 rounded-full ${category.dot}`} />
          {category.label}
        </span>
        <span className="inline-flex items-center rounded-full border border-stone-300 bg-white px-2 py-1 font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] text-stone-600">
          Updated for 2026
        </span>
      </div>
      <h1 className="mt-3 max-w-3xl font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">{calculator.h1}</h1>
      <p className="mt-2 max-w-3xl font-sans text-base font-normal leading-[1.65] text-stone-700">{calculator.description}</p>
      <CalculatorShell accent={category.accent}>
        <CalculatorFor slug={slug} />
      </CalculatorShell>
      <p className="mt-6 max-w-3xl font-sans text-base font-normal leading-[1.65] text-stone-700">{calculator.lead}</p>
      <FinancialDisclaimer />
      <AdSlot placement="after-calculator" />
      <GuideSection guide={guide} />
      <FaqAccordion faqs={guide.faqs} />
      <AdSlot placement="after-guide" />
      <section className="mt-10">
        <h2 className="font-sans text-xl font-semibold leading-[1.3] tracking-[-0.015em] md:text-[22px]">Related calculators</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {relatedCalculators(slug).map((item) => (
            <li key={item.slug}>
              <NavigationLink href={`/calculators/${item.slug}`} label={item.shortTitle} className="block rounded-md border border-stone-300 bg-white p-4 hover:border-stone-900">
                <span className="flex items-center gap-2">
                  <span className={`size-2 shrink-0 rounded-full ${categoryStyle[item.category].dot}`} />
                  <span className="font-sans text-sm font-semibold leading-[1.4]">{item.shortTitle}</span>
                </span>
                <span className="mt-1 block font-sans text-sm font-normal leading-[1.4] text-stone-700">{item.audience}</span>
              </NavigationLink>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
