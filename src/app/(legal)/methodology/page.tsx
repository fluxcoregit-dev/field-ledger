import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology",
  description: "Sources and formulas behind the FieldLedger calculators.",
  alternates: { canonical: "/methodology" },
};

export default function MethodologyPage() {
  return (
    <div className="article mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">Methodology</h1>
      <h2>2026 federal tax</h2>
      <p>
        Self-employment tax uses 92.35% of net profit, 12.4% Social Security up to the $184,500 wage base after W-2 Social Security wages, 2.9% Medicare, and 0.9% Additional Medicare Tax above the filing-status threshold. No self-employment tax is computed when net earnings are under $400. Half of regular self-employment tax is deducted before income tax.
      </p>
      <p>
        Standard deductions are $16,100 single or married filing separately, $24,150 head of household, and $32,200 married filing jointly. Income tax uses the 2026 brackets in Revenue Procedure 2025-32. The optional QBI deduction is 20% of profit minus half of self-employment tax, limited to 20% of taxable income before QBI, and only when taxable income is at or below the 2026 threshold. A $400 minimum is applied when qualified business income is at least $1,000 and the filer is treated as materially participating. State tax is an optional flat rate, not a state return.
      </p>
      <h2>Mileage</h2>
      <p>
        Business miles from January 1 through June 30, 2026 use 72.5 cents. Miles from July 1 through December 31, 2026 use 76 cents.
      </p>
      <h2>Etsy</h2>
      <p>
        US orders use a $0.20 listing fee, a 6.5% transaction fee on item price plus shipping charged, and payment processing of 3% plus $0.25 on the order total including sales tax. Offsite Ads are included only at the rate you enter.
      </p>
      <h2>Other tools</h2>
      <p>
        SaaS retention uses a monthly MRR bridge. NRR excludes new-customer revenue. Airbnb cash flow subtracts operating costs and an amortizing mortgage from booking revenue. Break-even occupancy uses fixed annual costs divided by the contribution from one booked night. The S corporation page compares self-employment tax with combined employee and employer FICA on the salary entered.
      </p>
      <h2>App Store and payment processors</h2>
      <p>
        The App Store page uses a US commission of 15% for the Small Business Program or a subscription after the first paid year, and 30% for the standard rate. Commission is applied to the price you enter, which should be net of tax Apple remits. The Stripe versus PayPal page uses Stripe’s standard US domestic card rate of 2.9% plus $0.30, plus 1.5% for an international card. PayPal Checkout uses 3.49% plus $0.49, PayPal Checkout cards use 2.99% plus $0.49, and Expanded Checkout cards use 2.89% plus $0.29. International PayPal commercial payments add 1.50%.
      </p>
      <h2>DoorDash, digital Etsy, and API tokens</h2>
      <p>
        The rideshare page subtracts each app’s platform service fee from gross fares, then applies 72.5 cents to January–June miles and 76 cents to July–December miles. The DoorDash page treats gallons times the gas price as the fuel cost, and lets the tax estimate use either that fuel cost or the IRS mileage rate. Hourly pay uses active dash hours. The digital Etsy page uses the same US fees as a physical order, with no shipping charge, and multiplies order profit by quantity sold per month after a hosting cost. The token calculator uses standard API list prices checked on 19 December 2026: OpenAI GPT-6 Luna, Terra, Sol, and Astra from OpenAI’s pricing page, and Claude Haiku 5.5, Sonnet 5.5, and Opus 5.5 from Anthropic’s published rates. Long-context tiers apply above 272,000 input tokens for those OpenAI models and above 100,000 input tokens for Haiku 5.5.
      </p>
    </div>
  );
}
