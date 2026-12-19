import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { CalculatorShell } from "@/components/calculator/CalculatorShell";
import { FaqAccordion } from "@/components/calculator/FaqAccordion";
import { FinancialDisclaimer } from "@/components/calculator/FinancialDisclaimer";
import { GuideSection } from "@/components/calculator/GuideSection";
import { CalculatorFor } from "@/components/calculators/registry";
import { getCalculator, relatedCalculators } from "@/config/calculators";
import { getGuide } from "@/lib/guides";

export function calculatorMetadata(slug: string): Metadata {
  const calculator = getCalculator(slug);
  if (!calculator) return { title: "Calculator" };
  return { title: calculator.title, description: calculator.description };
}

export function CalculatorArticle({ slug }: { slug: string }) {
  const calculator = getCalculator(slug);
  const guide = getGuide(slug);
  if (!calculator || !guide) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: calculator.title,
        description: calculator.description,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] text-muted-foreground">
        <Link href="/" className="hover:text-primary">
          Calculators
        </Link>{" "}
        / {calculator.shortTitle}
      </p>
      <h1 className="mt-2 max-w-3xl font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">{calculator.title}</h1>
      <p className="mt-2 max-w-3xl font-sans text-base font-normal leading-[1.65] text-stone-700">{calculator.description}</p>
      <CalculatorShell>
        <CalculatorFor slug={slug} />
      </CalculatorShell>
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
              <Link href={`/calculators/${item.slug}`} className="block rounded-md border border-stone-300 bg-white p-4 hover:border-stone-900">
                <span className="font-sans text-sm font-semibold leading-[1.4]">{item.shortTitle}</span>
                <span className="mt-1 block font-sans text-sm font-normal leading-[1.4] text-stone-700">{item.audience}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
