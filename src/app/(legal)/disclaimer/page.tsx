import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "FieldLedger results are estimates, not tax, legal, or investment advice.",
};

export default function DisclaimerPage() {
  return (
    <div className="article mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">Disclaimer</h1>
      <p>
        FieldLedger calculators produce estimates from the numbers you type and from published rates cited on the methodology page. They are not tax advice, legal advice, accounting advice, or investment advice. They do not prepare a tax return, approve a loan, or decide whether a worker is an employee or a contractor.
      </p>
      <p>
        Tax law, marketplace fees, lending standards, and local short-term rental rules change. A result can be wrong if an input is incomplete, if a deduction does not apply to you, or if a rule on this site is out of date. Check current IRS forms, your platform statements, and local rules. For a filing, an entity election, or a property purchase, consult a qualified professional.
      </p>
    </div>
  );
}
