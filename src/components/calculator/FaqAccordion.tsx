import type { Guide } from "@/lib/guides";

export function FaqAccordion({ faqs }: { faqs: Guide["faqs"] }) {
  return (
    <section className="article mt-10 max-w-3xl">
      <h2>FAQ</h2>
      <div className="mt-4 grid gap-3">
        {faqs.map((item) => (
          <details key={item.q} className="rounded-xl border border-border bg-card p-4">
            <summary className="flex min-h-11 cursor-pointer items-center font-medium">{item.q}</summary>
            <p className="mt-2 leading-7 text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
