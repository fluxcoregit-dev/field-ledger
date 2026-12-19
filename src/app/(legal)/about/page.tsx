import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "What FieldLedger calculates, and what it leaves to a professional.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="article mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">About FieldLedger</h1>
      <p>
        FieldLedger publishes free US calculators for situations that broad finance sites often flatten into one generic form: freelance self-employment tax, a 1099 offer beside a W-2 salary, rideshare and DoorDash pay after the 2026 mileage-rate change, S corporation salary, a freelance hourly rate, SaaS churn and MRR, Airbnb cash flow, Etsy order profit, App Store proceeds, and Stripe versus PayPal fees.
      </p>
      <p>
        Each calculator runs in the browser. The explanation under it walks through the inputs, the formula, a worked example, and the limits. The goal is a number you can check, not a filing, a loan approval, or a promise of ad revenue.
      </p>
      <p>
        Tax figures used for 2026 come from IRS self-employment tax rules, Form 1040-ES standard deductions, Revenue Procedure 2025-32 brackets and QBI thresholds, and the IRS standard mileage rates. Marketplace fees follow Etsy’s published US fee schedule. If a rate changes, the methodology page is the place to see what the current build uses.
      </p>
    </div>
  );
}
