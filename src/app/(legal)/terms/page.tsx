import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the FieldLedger calculators.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="article mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">Terms</h1>
      <p>
        FieldLedger provides free calculators and explanations for personal planning. By using the site, you agree that every result is an estimate based on the numbers you enter and the rates described on the methodology page.
      </p>
      <p>
        The calculators are not tax advice, legal advice, accounting advice, or investment advice. They do not file a return, approve a loan, set a marketplace price, or decide whether a worker is an employee. You are responsible for checking current IRS forms, platform fee pages, and local rules before you rely on a figure.
      </p>
      <p>
        Rates and fees change. A result can be wrong if an input is incomplete or if a published rate on this site is out of date. FieldLedger may update or remove a calculator without notice.
      </p>
      <p>
        The site is provided as is. To the extent allowed by law, FieldLedger is not liable for a decision made from a calculator result. The disclaimer page states the same limit in more detail.
      </p>
    </div>
  );
}
