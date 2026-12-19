import Link from "next/link";
import { calculators } from "@/config/calculators";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2">
        <div>
          <p className="font-heading text-lg text-primary">FieldLedger</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            US calculators for freelance tax, contract offers, driver pay, marketplace fees, SaaS retention, and short-term rentals. Estimates only. Not tax, legal, or investment advice.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {calculators.map((item) => (
            <Link key={item.slug} href={`/calculators/${item.slug}`} className="hover:text-primary">
              {item.shortTitle}
            </Link>
          ))}
          <Link href="/about" className="hover:text-primary">
            About
          </Link>
          <Link href="/contact" className="hover:text-primary">
            Contact
          </Link>
          <Link href="/privacy-policy" className="hover:text-primary">
            Privacy policy
          </Link>
          <Link href="/terms" className="hover:text-primary">
            Terms
          </Link>
          <Link href="/disclaimer" className="hover:text-primary">
            Disclaimer
          </Link>
        </div>
      </div>
    </footer>
  );
}
