import Link from "next/link";

export function FinancialDisclaimer() {
  return (
    <p className="mt-4 rounded-md border border-stone-300 bg-white px-4 py-3 text-sm leading-6 text-muted-foreground">
      Estimate only — not tax, legal, or financial advice. Inputs stay in your browser. Read the{" "}
      <Link href="/disclaimer" className="underline">
        disclaimer
      </Link>{" "}
      and{" "}
      <Link href="/terms" className="underline">
        terms
      </Link>{" "}
      before relying on a result.
    </p>
  );
}
