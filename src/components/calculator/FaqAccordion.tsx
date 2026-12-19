import type { Guide } from "@/lib/guides";

export function FaqAccordion({ faqs }: { faqs: Guide["faqs"] }) {
  return (
    <section className="article mt-10 max-w-3xl">
      <h2>FAQ</h2>
      <div className="mt-4 grid gap-3">
        {faqs.map((item) => (
          <details key={item.q} className="group rounded-md border border-stone-300 bg-white p-4">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-sans text-sm font-semibold leading-[1.4] [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-lg leading-none text-muted-foreground transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 font-sans text-base font-normal leading-[1.65] text-stone-700">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
