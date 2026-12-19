import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorFor } from "@/components/calculators/registry";
import { calculators, getCalculator } from "@/lib/catalog";
import { getGuide } from "@/lib/guides";

export function generateStaticParams() {
  return calculators.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator) return { title: "Calculator" };
  return {
    title: calculator.title,
    description: calculator.description,
  };
}

export default async function CalculatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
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
    <article className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-primary">
          Calculators
        </Link>{" "}
        / {calculator.shortTitle}
      </p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl leading-tight">{calculator.title}</h1>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-muted-foreground">{calculator.description}</p>
      <div className="mt-8">
        <CalculatorFor slug={slug} />
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        Estimate only. Figures stay in your browser. Read the <Link href="/disclaimer" className="underline">disclaimer</Link> before relying on a result.
      </p>
      <div className="article mt-10 max-w-3xl">
        {guide.explanation.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <section>
          <h2>FAQ</h2>
          <dl className="mt-4 grid gap-4">
            {guide.faqs.map((item) => (
              <div key={item.q} className="rounded-xl border border-border bg-card p-4">
                <dt className="font-medium">{item.q}</dt>
                <dd className="mt-2 leading-7 text-muted-foreground">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
}
