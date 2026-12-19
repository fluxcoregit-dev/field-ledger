"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultRow, SelectField, parseAmount } from "@/components/fields";
import { doordashNet, etsyDigitalProfit, TOKEN_MODELS, tokenCost } from "@/lib/calculators/niche";
import { money, moneyExact, num, pct } from "@/lib/format";
import type { FilingStatus } from "@/lib/tax-2026";

const statuses = [
  { value: "single", label: "Single" },
  { value: "mfj", label: "Married filing jointly" },
  { value: "hoh", label: "Head of household" },
  { value: "mfs", label: "Married filing separately" },
];

const modelOptions = TOKEN_MODELS.map((model) => ({
  value: model.id,
  label: `${model.name} · ${model.provider}`,
}));

export function TokenCalculator() {
  const [left, setLeft] = useState("gpt-6.2-sol");
  const [right, setRight] = useState("claude-sonnet-5-5");
  const [requests, setRequests] = useState("100000");
  const [inputTokens, setInputTokens] = useState("1500");
  const [outputTokens, setOutputTokens] = useState("400");
  const [cached, setCached] = useState("0");

  const leftCost = useMemo(
    () => tokenCost({ modelId: left, requests: parseAmount(requests), inputTokens: parseAmount(inputTokens), outputTokens: parseAmount(outputTokens), cachedShare: parseAmount(cached) / 100 }),
    [left, requests, inputTokens, outputTokens, cached],
  );
  const rightCost = useMemo(
    () => tokenCost({ modelId: right, requests: parseAmount(requests), inputTokens: parseAmount(inputTokens), outputTokens: parseAmount(outputTokens), cachedShare: parseAmount(cached) / 100 }),
    [right, requests, inputTokens, outputTokens, cached],
  );
  const cheaper = leftCost.monthly <= rightCost.monthly ? leftCost.model.name : rightCost.model.name;

  return (
    <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <SelectField id="left-model" label="First model" value={left} onChange={setLeft} options={modelOptions} />
        <SelectField id="right-model" label="Second model" value={right} onChange={setRight} options={modelOptions} />
        <NumberField id="requests" label="Requests per month" value={requests} onChange={setRequests} slider={{ min: 1000, max: 500000, step: 1000 }} />
        <NumberField id="in-tokens" label="Input tokens per request" value={inputTokens} onChange={setInputTokens} slider={{ min: 200, max: 20000, step: 100 }} />
        <NumberField id="out-tokens" label="Output tokens per request" value={outputTokens} onChange={setOutputTokens} slider={{ min: 50, max: 4000, step: 50 }} />
        <NumberField id="cached" label="Share of input tokens that are cached" suffix="%" value={cached} onChange={setCached} slider={{ min: 0, max: 90, step: 5 }} hint="Cached input is billed at the cache-read rate. Leave 0 if you do not use prompt caching." />
      </form>
      <aside className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <p className="text-sm text-muted-foreground">Lower monthly token cost</p>
        <p className="font-heading text-4xl font-bold text-emerald-700">{cheaper}</p>
        <div className="mt-4">
          <ResultRow label={`${leftCost.model.name} per request`} value={moneyExact(leftCost.perRequest)} />
          <ResultRow label={`${leftCost.model.name} per month`} value={money(leftCost.monthly)} emphasize />
          <ResultRow label={`${rightCost.model.name} per request`} value={moneyExact(rightCost.perRequest)} />
          <ResultRow label={`${rightCost.model.name} per month`} value={money(rightCost.monthly)} emphasize />
          <ResultRow label="Monthly difference" value={money(Math.abs(leftCost.monthly - rightCost.monthly))} />
          <ResultRow label={`${leftCost.model.name} rates used`} value={`$${leftCost.inputRate} in / $${leftCost.outputRate} out`} />
          <ResultRow label={`${rightCost.model.name} rates used`} value={`$${rightCost.inputRate} in / $${rightCost.outputRate} out`} />
        </div>
        <p className="mt-3 text-xs leading-5 text-muted-foreground">Standard list prices per 1 million tokens, checked 19 December 2026. Long-context rates apply when a request passes the model’s published threshold.</p>
      </aside>
    </div>
  );
}

export function EtsyDigitalCalculator() {
  const [price, setPrice] = useState("8");
  const [tax, setTax] = useState("0.64");
  const [sales, setSales] = useState("120");
  const [creation, setCreation] = useState("0.40");
  const [ads, setAds] = useState("0");
  const [listing, setListing] = useState("yes");
  const result = useMemo(
    () =>
      etsyDigitalProfit({
        price: parseAmount(price),
        salesTax: parseAmount(tax),
        salesPerMonth: parseAmount(sales),
        creationCost: parseAmount(creation),
        offsiteAdsRate: parseAmount(ads) / 100,
        includeListingFee: listing === "yes",
      }),
    [price, tax, sales, creation, ads, listing],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <NumberField id="digital-price" label="Download price" prefix="$" value={price} onChange={setPrice} slider={{ min: 1, max: 40, step: 0.5 }} />
        <NumberField id="digital-tax" label="Sales tax collected" prefix="$" value={tax} onChange={setTax} hint="Processing includes sales tax. The 6.5% transaction fee does not, for a US seller." />
        <NumberField id="digital-sales" label="Sales per month" value={sales} onChange={setSales} slider={{ min: 10, max: 500, step: 5 }} />
        <NumberField id="digital-cost" label="Cost allocated to one sale" prefix="$" value={creation} onChange={setCreation} hint="Design time, fonts, or software, divided across expected sales. Use 0 if you only want fee math." />
        <NumberField id="digital-ads" label="Offsite Ads rate, if attributed" suffix="%" value={ads} onChange={setAds} slider={{ min: 0, max: 15, step: 1 }} />
        <SelectField
          id="digital-listing"
          label="Include the $0.20 listing renewal"
          value={listing}
          onChange={setListing}
          options={[
            { value: "yes", label: "Yes, count $0.20 on this sale" },
            { value: "no", label: "No" },
          ]}
        />
      </form>
      <aside className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <p className="text-sm text-muted-foreground">Profit on one download</p>
        <p className={`font-heading text-4xl font-bold ${result.profit < 0 ? "text-destructive" : "text-emerald-700"}`}>{moneyExact(result.profit)}</p>
        <div className="mt-4">
          <ResultRow label="Listing fee" value={moneyExact(result.listingFee)} />
          <ResultRow label="Transaction fee, 6.5%" value={moneyExact(result.transactionFee)} />
          <ResultRow label="Payment processing" value={moneyExact(result.processingFee)} />
          <ResultRow label="Offsite Ads" value={moneyExact(result.offsiteAdsFee)} />
          <ResultRow label="Fees as a share of price" value={pct(result.feeShare ?? 0)} />
          <ResultRow label="Monthly profit at this volume" value={money(result.monthlyProfit)} emphasize />
        </div>
      </aside>
    </div>
  );
}

export function DoorDashCalculator() {
  const [status, setStatus] = useState<FilingStatus>("single");
  const [base, setBase] = useState("18000");
  const [tips, setTips] = useState("14000");
  const [promo, setPromo] = useState("2200");
  const [h1, setH1] = useState("7000");
  const [h2, setH2] = useState("8000");
  const [mpg, setMpg] = useState("28");
  const [gas, setGas] = useState("3.40");
  const [other, setOther] = useState("600");
  const [hours, setHours] = useState("1200");
  const [stateRate, setStateRate] = useState("4");
  const result = useMemo(
    () =>
      doordashNet({
        filingStatus: status,
        basePay: parseAmount(base),
        tips: parseAmount(tips),
        promotions: parseAmount(promo),
        milesH1: parseAmount(h1),
        milesH2: parseAmount(h2),
        mpg: parseAmount(mpg),
        gasPrice: parseAmount(gas),
        otherCosts: parseAmount(other),
        onlineHours: parseAmount(hours),
        stateRate: parseAmount(stateRate) / 100,
      }),
    [status, base, tips, promo, h1, h2, mpg, gas, other, hours, stateRate],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <SelectField id="dash-status" label="Filing status" value={status} onChange={(value) => setStatus(value as FilingStatus)} options={statuses} />
        <NumberField id="base" label="Base pay" prefix="$" value={base} onChange={setBase} />
        <NumberField id="tips" label="Tips" prefix="$" value={tips} onChange={setTips} />
        <NumberField id="promo" label="Peak pay and promotions" prefix="$" value={promo} onChange={setPromo} />
        <NumberField id="dash-h1" label="Miles, January–June" value={h1} onChange={setH1} hint="2026 mileage rate: 72.5 cents." />
        <NumberField id="dash-h2" label="Miles, July–December" value={h2} onChange={setH2} hint="2026 mileage rate: 76 cents." />
        <NumberField id="mpg" label="Miles per gallon" value={mpg} onChange={setMpg} slider={{ min: 12, max: 50, step: 1 }} />
        <NumberField id="gas" label="Gas price per gallon" prefix="$" value={gas} onChange={setGas} slider={{ min: 2, max: 6, step: 0.05 }} />
        <NumberField id="dash-other" label="Other cash costs" prefix="$" value={other} onChange={setOther} hint="Phone share, bags, parking, and tolls." />
        <NumberField id="dash-hours" label="Online hours" value={hours} onChange={setHours} />
        <NumberField id="dash-state" label="Rough state tax rate" suffix="%" value={stateRate} onChange={setStateRate} slider={{ min: 0, max: 13, step: 0.5 }} />
      </form>
      <aside className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <p className="text-sm text-muted-foreground">Cash left after gas, other costs, and estimated tax</p>
        <p className="font-heading text-4xl font-bold text-emerald-700">{money(result.afterTax)}</p>
        <div className="mt-4">
          <ResultRow label="Total DoorDash pay" value={money(result.payouts)} />
          <ResultRow label="Gallons used" value={num(result.gallons, 1)} />
          <ResultRow label="Gas cost" value={moneyExact(result.gasCost)} />
          <ResultRow label="Cash profit after gas and other costs" value={money(result.cashProfit)} />
          <ResultRow label="Mileage deduction for tax" value={moneyExact(result.mileage)} />
          <ResultRow label="Profit used for tax" value={money(result.taxProfit)} />
          <ResultRow label="Self-employment tax" value={moneyExact(result.seTax)} />
          <ResultRow label="Total estimated tax" value={moneyExact(result.totalTax)} />
          <ResultRow label="Quarterly set-aside" value={moneyExact(result.quarterly)} />
          <ResultRow label="Cash per online hour after tax" value={moneyExact(result.hourlyAfterTax ?? 0)} emphasize />
        </div>
      </aside>
    </div>
  );
}
