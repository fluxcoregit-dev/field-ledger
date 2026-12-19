import type { CalculatorMeta } from "@/config/calculators";
import { siteUrl } from "@/config/calculators";
import { categoryStyle } from "@/lib/category-style";
import type { Guide } from "@/lib/guides";

export function CalculatorJsonLd({ calculator, guide }: { calculator: CalculatorMeta; guide: Guide }) {
  const base = siteUrl();
  const pageUrl = `${base}/calculators/${calculator.slug}`;
  const category = categoryStyle[calculator.category];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["WebApplication", "SoftwareApplication"],
        name: calculator.h1,
        description: calculator.metaDescription,
        url: pageUrl,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        dateModified: calculator.lastUpdated,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: {
          "@type": "Organization",
          name: "Axiom Group",
          url: "https://axiomgroup.services",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
          { "@type": "ListItem", position: 2, name: "Calculators", item: `${base}/#calculators` },
          { "@type": "ListItem", position: 3, name: category.label, item: `${base}/#calculators` },
          { "@type": "ListItem", position: 4, name: calculator.h1, item: pageUrl },
        ],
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
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
