"use client";

import { useMemo, useState } from "react";
import { BreakdownBar, NumberField, ResultRow, SelectField, parseAmount } from "@/components/fields";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { ResultPanel } from "@/components/calculator/ResultPanel";
import { appStoreNet, compareProcessors } from "@/lib/calculators/fees";
import { moneyExact, pct } from "@/lib/format";

export function AppStoreCalculator() {
  const [price, setPrice] = useState("4.99");
  const [units, setUnits] = useState("500");
  const [program, setProgram] = useState("small");

  const rate = program === "standard" ? 0.3 : 0.15;
  const result = useMemo(
    () => appStoreNet({ price: parseAmount(price), commissionRate: rate, units: parseAmount(units) }),
    [price, rate, units],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(event) => event.preventDefault()}>
        <NumberField id="app-price" label="Price Apple uses for commission" prefix="$" value={price} onChange={setPrice} slider={{ min: 0.99, max: 99.99, step: 1 }} hint="Enter the price net of tax Apple collects and remits." />
        <NumberField id="app-units" label="Paid units" value={units} onChange={setUnits} slider={{ min: 1, max: 5000, step: 1 }} presets={[{ value: "100", label: "100" }, { value: "500", label: "500" }, { value: "1000", label: "1,000" }]} />
        <SelectField
          id="app-program"
          label="Commission"
          value={program}
          onChange={setProgram}
          options={[
            { value: "small", label: "15% — Small Business Program or subscription after year one" },
            { value: "standard", label: "30% — standard US App Store commission" },
          ]}
        />
      </form>
      <ResultPanel positive={result.net > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Net proceeds</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0F5132] md:text-4xl">
          <AnimatedCurrency value={result.net} digits={2} />
        </p>
        <BreakdownBar net={result.net} taxes={0} fees={result.commission} feeLabel="Apple commission" />
        <div className="mt-4">
          <ResultRow label="Gross customer price" value={moneyExact(result.gross)} />
          <ResultRow label="Apple commission" value={moneyExact(result.commission)} />
          <ResultRow label="Net per sale" value={moneyExact(result.netPerSale)} />
          <ResultRow label="Share you keep" value={pct(result.keepRate)} emphasize />
        </div>
      </ResultPanel>
    </div>
  );
}

export function ProcessorCalculator() {
  const [amount, setAmount] = useState("50");
  const [transactions, setTransactions] = useState("200");
  const [region, setRegion] = useState("domestic");

  const result = useMemo(
    () => compareProcessors(parseAmount(amount), parseAmount(transactions), region === "international"),
    [amount, transactions, region],
  );
  const checkout = result.paypal.find((item) => item.rate.id === "paypal-checkout");

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(event) => event.preventDefault()}>
        <NumberField id="order-amount" label="Order amount" prefix="$" value={amount} onChange={setAmount} slider={{ min: 5, max: 500, step: 5 }} presets={[{ value: "25", label: "$25" }, { value: "50", label: "$50" }, { value: "100", label: "$100" }]} />
        <NumberField id="order-count" label="Transactions" value={transactions} onChange={setTransactions} slider={{ min: 1, max: 2000, step: 1 }} />
        <SelectField
          id="order-region"
          label="Card or buyer location"
          value={region}
          onChange={setRegion}
          options={[
            { value: "domestic", label: "US domestic" },
            { value: "international", label: "International — add 1.5%" },
          ]}
        />
      </form>
      <ResultPanel positive={Boolean(checkout && result.stripe.fees < checkout.fees)} badge="Net Advantage">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Stripe fees</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#141413] md:text-4xl">
          <AnimatedCurrency value={result.stripe.fees} digits={2} />
        </p>
        <BreakdownBar net={result.stripe.net} taxes={0} fees={result.stripe.fees} feeLabel="Stripe fees" />
        <div className="mt-4">
          <ResultRow label="Gross sales" value={moneyExact(result.stripe.gross)} />
          <ResultRow label="Stripe net" value={moneyExact(result.stripe.net)} />
          {result.paypal.map((item) => (
            <ResultRow key={item.rate.id} label={`${item.rate.name} fees`} value={moneyExact(item.fees)} />
          ))}
          <ResultRow
            label="PayPal Checkout minus Stripe"
            value={moneyExact(checkout ? checkout.fees - result.stripe.fees : 0)}
            emphasize
          />
        </div>
      </ResultPanel>
    </div>
  );
}
