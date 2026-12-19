import Link from "next/link";
import { calculators } from "@/lib/catalog";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="font-heading text-xl tracking-tight text-primary">
          FieldLedger
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <Link href="/#calculators" className="hover:text-primary">
            Calculators
          </Link>
          <Link href="/methodology" className="hover:text-primary">
            Methodology
          </Link>
          <Link href="/about" className="hover:text-primary">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2">
        <div>
          <p className="font-heading text-lg text-primary">FieldLedger</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            US calculators for freelance tax, contract offers, driver pay, SaaS retention, short-term rentals, and marketplace fees. Estimates only. Not tax, legal, or investment advice.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {calculators.map((item) => (
            <Link key={item.slug} href={`/calculators/${item.slug}`} className="hover:text-primary">
              {item.shortTitle}
            </Link>
          ))}
          <Link href="/disclaimer" className="hover:text-primary">
            Disclaimer
          </Link>
          <Link href="/privacy" className="hover:text-primary">
            Privacy
          </Link>
          <Link href="/contact" className="hover:text-primary">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
