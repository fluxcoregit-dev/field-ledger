import Link from "next/link";
import { FieldLedgerLogo } from "@/components/brand/FieldLedgerLogo";

const taxAndWork = [
  { href: "/calculators/freelance-self-employment-tax", label: "Freelance SE tax" },
  { href: "/calculators/1099-vs-w2", label: "1099 vs W-2" },
  { href: "/calculators/s-corp-salary-savings", label: "S corp salary" },
  { href: "/calculators/freelance-hourly-rate", label: "Freelance rate" },
  { href: "/calculators/rideshare-doordash-net-pay", label: "Driver net pay" },
  { href: "/calculators/doordash-driver-net", label: "DoorDash net pay" },
];

const businessAndFees = [
  { href: "/calculators/etsy-seller-profit", label: "Etsy profit" },
  { href: "/calculators/etsy-digital-product-fees", label: "Etsy digital fees" },
  { href: "/calculators/app-store-net-revenue", label: "App Store net" },
  { href: "/calculators/stripe-vs-paypal-fees", label: "Stripe vs PayPal" },
  { href: "/calculators/saas-churn-mrr", label: "SaaS churn & MRR" },
  { href: "/calculators/airbnb-roi", label: "Airbnb ROI" },
  { href: "/calculators/openai-vs-claude-api-cost", label: "OpenAI vs Claude cost" },
];

const companyAndLegal = [
  { href: "/about", label: "About" },
  { href: "/methodology", label: "Methodology" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
];

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="font-sans text-sm font-semibold leading-[1.4] text-stone-100">{title}</p>
      <ul className="mt-3 grid gap-1 text-sm">
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="inline-flex min-h-10 items-center text-stone-300 hover:text-white">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-stone-950 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <FieldLedgerLogo variant="light" />
          <p className="mt-2 font-sans text-sm font-normal leading-[1.65] text-stone-400">
            FieldLedger publishes US calculators for freelance tax, contract offers, driver pay, and marketplace fees. Every result is an estimate for planning, not tax, legal, or investment advice.
          </p>
        </div>
        <FooterColumn title="Tax & Work" links={taxAndWork} />
        <FooterColumn title="Business & Fees" links={businessAndFees} />
        <FooterColumn title="Company & Legal" links={companyAndLegal} />
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm">
          <p className="text-stone-400">FieldLedger is a product operated by Axiom Group.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/privacy-policy" className="inline-flex min-h-10 items-center text-stone-200 underline underline-offset-2 hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="inline-flex min-h-10 items-center text-stone-200 underline underline-offset-2 hover:text-white">
              Disclaimer
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
