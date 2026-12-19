import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach FieldLedger about a calculator or a correction.",
};

export default function ContactPage() {
  return (
    <div className="article mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">Contact</h1>
      <p>
        FieldLedger does not collect messages through a form. Calculator inputs stay in your browser, and this site does not ask for an account.
      </p>
      <p>
        If a rate, fee, or formula looks wrong, note the calculator name, the inputs you used, and the result you expected. A public contact email belongs on this page once the site is operated on its own domain, so readers can report a correction.
      </p>
    </div>
  );
}
