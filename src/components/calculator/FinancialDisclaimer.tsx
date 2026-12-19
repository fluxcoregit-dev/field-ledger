import Link from "next/link";

export function FinancialDisclaimer() {
  return (
    <p className="mt-4 rounded-xl border border-border bg-card px-4 py-3 text-sm leading-6 text-muted-foreground">
      Estimates only. These figures are not tax, legal, accounting, or investment advice. Inputs stay in your browser. Read the{" "}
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
