"use client";

import { useMemo, useState } from "react";
import { BreakdownBar, NumberField, ResultRow, SelectField, parseAmount } from "@/components/fields";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { ResultPanel } from "@/components/calculator/ResultPanel";
import { appStoreNet, compareProcessors, type SalePath, type Storefront } from "@/lib/calculators/fees";
import { moneyExact, pct } from "@/lib/format";

export function AppStoreCalculator() {
  const [price, setPrice] = useState("4.99");
  const [units, setUnits] = useState("500");
  const [program, setProgram] = useState("small");
  const [storefront, setStorefront] = useState<Storefront>("us");
  const [path, setPath] = useState<SalePath>("iap");
  const [proceeds, setProceeds] = useState("0");

  const result = useMemo(
    () =>
      appStoreNet({
        price: parseAmount(price),
        commissionRate: program === "standard" ? 0.3 : 0.15,
        units: parseAmount(units),
        storefront,
        program: program === "standard" ? "standard" : "small",
        path,
        annualProceeds: parseAmount(proceeds),
      }),
    [price, units, program, storefront, path, proceeds],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(event) => event.preventDefault()}>
        <NumberField id="app-price" label="Price Apple uses for commission" prefix="$" value={price} onChange={setPrice} slider={{ min: 0.99, max: 99.99, step: 1 }} hint="Enter the price net of tax Apple collects and remits." />
        <NumberField id="app-units" label="Paid units" value={units} onChange={setUnits} slider={{ min: 1, max: 5000, step: 1 }} presets={[{ value: "100", label: "100" }, { value: "500", label: "500" }, { value: "1000", label: "1,000" }]} />
        <SelectField
          id="app-storefront"
          label="Storefront"
          value={storefront}
          onChange={(value) => setStorefront(value as Storefront)}
          options={[
            { value: "us", label: "United States" },
            { value: "eu", label: "European Union" },
            { value: "jp", label: "Japan" },
            { value: "cn", label: "China mainland" },
          ]}
        />
        <SelectField
          id="app-path"
          label="Sale path"
          value={path}
          onChange={(value) => setPath(value as SalePath)}
          options={[
            { value: "iap", label: "Paid app or in-app purchase" },
            { value: "subscription-renewal", label: "Subscription after the first paid year" },
            { value: "link-out", label: "Link out to web checkout" },
          ]}
        />
        <SelectField
          id="app-program"
          label="Program"
          value={program}
          onChange={setProgram}
          options={[
            { value: "small", label: "Small Business Program" },
            { value: "standard", label: "Standard commission" },
          ]}
        />
        <NumberField id="app-proceeds" label="Proceeds in the prior year" prefix="$" value={proceeds} onChange={setProceeds} hint="The Small Business rate is checked against the $1 million proceeds limit." />
      </form>
      <ResultPanel positive={result.net > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Net proceeds</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0F5132] md:text-4xl">
          <AnimatedCurrency value={result.net} digits={2} />
        </p>
        <BreakdownBar net={result.net} taxes={0} fees={result.commission} feeLabel="Apple commission" />
        <div className="mt-4">
          <ResultRow label="Gross customer price" value={moneyExact(result.gross)} />
          <ResultRow label="Commission rate used" value={pct(result.rate)} />
          <ResultRow label="Apple commission" value={moneyExact(result.commission)} />
          <ResultRow label="Net per sale" value={moneyExact(result.netPerSale)} />
          <ResultRow label="Share you keep" value={pct(result.keepRate)} emphasize />
        </div>
        <p className="mt-3 text-xs leading-5 text-muted-foreground">{result.note}</p>
      </ResultPanel>
    </div>
  );
}

export function ProcessorCalculator() {
  const [amount, setAmount] = useState("50");
  const [transactions, setTransactions] = useState("200");
  const [region, setRegion] = useState("domestic");
  const [conversion, setConversion] = useState("no");
  const [receive, setReceive] = useState("0");
  const [stripePercent, setStripePercent] = useState("2.9");
  const [stripeFixed, setStripeFixed] = useState("0.30");

  const result = useMemo(
    () =>
      compareProcessors(parseAmount(amount), parseAmount(transactions), region === "international", {
        convertCurrency: conversion === "yes",
        reverseNet: parseAmount(receive),
        stripePercent: parseAmount(stripePercent) / 100,
        stripeFixed: parseAmount(stripeFixed),
      }),
    [amount, transactions, region, conversion, receive, stripePercent, stripeFixed],
  );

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
        <SelectField id="order-fx" label="Currency conversion" value={conversion} onChange={setConversion} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes — Stripe 1%, PayPal about 3%" }]} />
        <NumberField id="receive" label="Amount you need to receive on Stripe" prefix="$" value={receive} onChange={setReceive} hint="Optional reverse calculation. Leave 0 to skip it." />
        <NumberField id="stripe-percent" label="Stripe percent" suffix="%" value={stripePercent} onChange={setStripePercent} />
        <NumberField id="stripe-fixed" label="Stripe fixed fee" prefix="$" value={stripeFixed} onChange={setStripeFixed} />
      </form>
      <ResultPanel positive={result.cheapest.id.startsWith("stripe")} badge="Net Advantage">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Lowest fee on this volume: {result.cheapest.name}</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#141413] md:text-4xl">
          <AnimatedCurrency value={result.cheapest.fees} digits={2} />
        </p>
        <BreakdownBar net={result.stripe.net} taxes={0} fees={result.stripe.fees} feeLabel="Stripe fees" />
        <div className="mt-4">
          <ResultRow label="Gross sales" value={moneyExact(result.stripe.gross)} />
          <ResultRow label="Stripe fees" value={moneyExact(result.stripe.fees)} />
          <ResultRow label="Stripe net" value={moneyExact(result.stripe.net)} />
          {result.paypal.map((item) => (
            <ResultRow key={item.rate.id} label={`${item.rate.name} fees`} value={moneyExact(item.fees)} />
          ))}
          {result.chargeForNet !== null ? <ResultRow label="Stripe charge to receive the target" value={moneyExact(result.chargeForNet)} /> : null}
          <ResultRow label="Cheapest option" value={result.cheapest.name} emphasize />
        </div>
      </ResultPanel>
    </div>
  );
}
