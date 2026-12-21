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
        Standard deductions are $16,100 single or married filing separately, $24,150 head of household, and $32,200 married filing jointly. Income tax uses the 2026 brackets in Revenue Procedure 2025-32. The QBI deduction is 20% of profit minus half of self-employment tax and any health or retirement deduction entered, limited to 20% of taxable income before QBI. Above the 2026 threshold, the wage and property limit phases in over $75,000, or $150,000 for joint returns, and a specified service business loses the deduction across that same range. A $400 minimum is applied when qualified business income is at least $1,000 and the filer is treated as materially participating. Qualified tips can reduce income tax by up to $25,000, reduced as income rises above $150,000, or $300,000 on a joint return. Married filing separately cannot claim that deduction. The next estimated-tax date and the 90%, 100%, or 110% safe harbor are shown from the date of the calculation. State tax uses 2026 brackets and deductions from the Tax Foundation table, with Georgia at 4.99% and a $15,000 or $30,000 standard deduction after HB 463, and Utah at 4.45% after SB 60. Head of household and married filing separately use the single schedule. Local tax, Connecticut and New York benefit recapture, and high-income phaseouts are not modeled. Washington does not tax this wage or business income. A flat rate remains available.
      </p>
      <h2>Mileage</h2>
      <p>
        Business miles from January 1 through June 30, 2026 use 72.5 cents. Miles from July 1 through December 31, 2026 use 76 cents.
      </p>
      <h2>Etsy</h2>
      <p>
        Orders use a $0.20 listing fee, plus $0.20 for each extra unit when the listing renews, and a 6.5% transaction fee on item price plus shipping charged. Payment processing uses Etsy’s published rate for the shop’s bank-account country, on the order total including sales tax. A flat fee published in US dollars is applied as published. A flat fee published in another currency is entered after the seller converts it into the currency of the order. Regulatory operating fees use the rates on Etsy’s help page checked 21 December 2026. Offsite Ads use the rate entered and stop at $100. Currency conversion, when selected, is 2.5%. Etsy Ads are the dollar amount entered. VAT on seller fees is not added.
      </p>
      <h2>Other tools</h2>
      <p>
        SaaS retention uses a monthly MRR bridge. NRR excludes new-customer revenue. Lifetime value after margin is average revenue times gross margin, divided by monthly customer churn. CAC payback is acquisition cost divided by monthly gross profit. Airbnb cash flow subtracts operating costs and an amortizing mortgage from booking revenue. The default mortgage rate is 7.15%, the Freddie Mac 30-year average on 17 December 2026. Depreciation is building basis divided by 27.5. The page does not look up local listing comps. The S corporation page compares after-tax cash. Sole-proprietor profit uses self-employment tax and QBI. The S corporation uses payroll tax, $42 of federal unemployment tax, any state unemployment tax entered, income tax, and QBI on the K-1 only.
      </p>
      <h2>App Store and payment processors</h2>
      <p>
        The App Store page uses a US commission of 15% for the Small Business Program or a subscription after the first paid year, and 30% for the standard rate. The Small Business rate is not used when prior-year proceeds entered are over $1 million. EU Apple In-App Purchase is 26% or 15% from 1 October 2026. Japan is 21% or 10%, plus 5% Apple payment processing. China mainland is 25% or 12% from 15 March 2026. A US link-out is shown at 0% Apple commission as of 21 December 2026, because Apple’s proposed rates are not approved. Commission is applied to the price you enter, which should be net of tax Apple remits. The Stripe versus PayPal page uses Stripe’s standard US domestic card rate of 2.9% plus $0.30, plus 1.5% for an international card, and 1% when currency conversion is selected. PayPal Checkout uses 3.49% plus $0.49, PayPal Checkout cards use 2.99% plus $0.49, and Expanded Checkout cards use 2.89% plus $0.29. International PayPal commercial payments add 1.50%. PayPal conversion, when selected, adds about 3%. Rates can be edited. The page also solves the Stripe charge needed to receive a target amount.
      </p>
      <h2>DoorDash, digital Etsy, and API tokens</h2>
      <p>
        The rideshare page subtracts each app’s platform service fee from fares, keeps tips out of that fee, then applies 72.5 cents to January–June miles and 76 cents to July–December miles, including deadhead miles. Fuel is a cash cost. The mileage amount is the economic vehicle cost. The DoorDash page treats gallons times the gas price as the fuel cost, subtracts an optional car cost per mile, and defaults the tax estimate to the full-year mileage blend. The default gas price is $3.34, the AAA national average on 21 December 2026. Hourly pay uses available hours when those are entered. The digital Etsy page uses the same country fee rules as a physical order, with no shipping charge, and multiplies order profit by quantity sold per month after a hosting cost. That monthly result is pre-tax self-employment margin. The token calculator uses API list prices checked on 21 December 2026: OpenAI GPT-6 Luna, Terra, Sol, and Astra, Claude Haiku 5.5, Sonnet 5.5, Opus 5.5, and Fable 5.2, and Gemini 4 Carbon, Neon, and Helium. Cache reads, cache writes, and batch rates are included where the provider publishes them. Long-context tiers apply above 272,000 input tokens for those OpenAI models and above 100,000 input tokens for Haiku 5.5. Per-request cost below one cent is shown to four decimal places.
      </p>
    </div>
  );
}
