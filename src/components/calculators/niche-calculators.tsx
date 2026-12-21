"use client";

import { useMemo, useState } from "react";
import { BreakdownBar, MoreFields, NumberField, ResultRow, SelectField, parseAmount } from "@/components/fields";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { ResultPanel } from "@/components/calculator/ResultPanel";
import { ETSY_SHOPS, etsyShop } from "@/lib/calculators/etsy";
import { doordashNet, etsyDigitalProfit, TOKEN_MODELS, tokenCost } from "@/lib/calculators/niche";
import { money, moneyExact, moneyPrecise, pct } from "@/lib/format";
import { STATE_OPTIONS } from "@/lib/state-tax-2026";
import { cleanQueryAmount, useQueryPrefill } from "@/lib/query-prefill";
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
  const [writes, setWrites] = useState("0");
  const [batch, setBatch] = useState("no");

  useQueryPrefill((params) => {
    const nextRequests = cleanQueryAmount(params.get("requests"));
    const nextInput = cleanQueryAmount(params.get("input"));
    const nextOutput = cleanQueryAmount(params.get("output"));
    if (nextRequests) setRequests(nextRequests);
    if (nextInput) setInputTokens(nextInput);
    if (nextOutput) setOutputTokens(nextOutput);
  });

  const leftCost = useMemo(
    () => tokenCost({ modelId: left, requests: parseAmount(requests), inputTokens: parseAmount(inputTokens), outputTokens: parseAmount(outputTokens), cachedShare: parseAmount(cached) / 100, cacheWriteShare: parseAmount(writes) / 100, batch: batch === "yes" }),
    [left, requests, inputTokens, outputTokens, cached, writes, batch],
  );
  const rightCost = useMemo(
    () => tokenCost({ modelId: right, requests: parseAmount(requests), inputTokens: parseAmount(inputTokens), outputTokens: parseAmount(outputTokens), cachedShare: parseAmount(cached) / 100, cacheWriteShare: parseAmount(writes) / 100, batch: batch === "yes" }),
    [right, requests, inputTokens, outputTokens, cached, writes, batch],
  );
  const monthlyGap = Math.abs(leftCost.monthly - rightCost.monthly);
  const tied = monthlyGap < 0.005;
  const cheaper = leftCost.monthly <= rightCost.monthly ? leftCost.model.name : rightCost.model.name;

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <SelectField id="left-model" label="First model" value={left} onChange={setLeft} options={modelOptions} />
        <SelectField id="right-model" label="Second model" value={right} onChange={setRight} options={modelOptions} />
        <NumberField id="requests" label="Requests per month" value={requests} onChange={setRequests} slider={{ min: 1000, max: 500000, step: 1000 }} presets={[{ value: "50000", label: "50k" }, { value: "100000", label: "100k" }, { value: "250000", label: "250k" }]} />
        <NumberField id="in-tokens" label="Input tokens per request" value={inputTokens} onChange={setInputTokens} slider={{ min: 200, max: 20000, step: 100 }} />
        <NumberField id="out-tokens" label="Output tokens per request" value={outputTokens} onChange={setOutputTokens} slider={{ min: 50, max: 4000, step: 50 }} />
        <MoreFields title="Cache and batch pricing">
          <NumberField id="cached" label="Share of input tokens that are cache reads" suffix="%" value={cached} onChange={setCached} slider={{ min: 0, max: 90, step: 5 }} hint="Cache reads use the published cache-read rate." />
          <NumberField id="writes" label="Share of input tokens that are cache writes" suffix="%" value={writes} onChange={setWrites} slider={{ min: 0, max: 90, step: 5 }} hint="A cache write uses the write rate. OpenAI’s 30-minute write rate is the one used here." />
          <SelectField id="batch" label="Batch pricing" value={batch} onChange={setBatch} options={[{ value: "no", label: "Standard" }, { value: "yes", label: "Batch, where the model publishes a batch rate" }]} />
        </MoreFields>
      </form>
      <ResultPanel>
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">{tied ? "Monthly token cost" : "Lower monthly token cost"}</p>
        <p data-result-hero="" className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] text-[#141413] md:text-4xl">{tied ? "Same for both models" : cheaper}</p>
        <BreakdownBar
          net={Math.min(leftCost.monthly, rightCost.monthly)}
          taxes={0}
          fees={monthlyGap}
          netLabel={tied ? "Monthly cost" : "Lower monthly cost"}
          taxLabel="Taxes/deductions"
          feeLabel="Cost difference"
        />
        <div className="mt-4">
          <ResultRow label={`${leftCost.model.name} per request`} value={moneyPrecise(leftCost.perRequest)} />
          <ResultRow label={`${leftCost.model.name} per month`} value={money(leftCost.monthly)} emphasize />
          <ResultRow label={`${rightCost.model.name} per request`} value={moneyPrecise(rightCost.perRequest)} />
          <ResultRow label={`${rightCost.model.name} per month`} value={money(rightCost.monthly)} emphasize />
          <ResultRow label="Monthly difference" value={money(Math.abs(leftCost.monthly - rightCost.monthly))} />
          <ResultRow label={`${leftCost.model.name} rates used`} value={`$${leftCost.inputRate} in / $${leftCost.outputRate} out`} />
          <ResultRow label={`${rightCost.model.name} rates used`} value={`$${rightCost.inputRate} in / $${rightCost.outputRate} out`} />
        </div>
        <p className="mt-3 text-xs leading-5 text-muted-foreground">List prices per 1 million tokens, checked 21 December 2026. Gemini cache writes are priced at the input rate until Google’s 12 January 2027 cache-write change. Long-context rates apply when a request passes the model’s published threshold.</p>
      </ResultPanel>
    </div>
  );
}

export function EtsyDigitalCalculator() {
  const [price, setPrice] = useState("8");
  const [tax, setTax] = useState("0.64");
  const [quantity, setQuantity] = useState("120");
  const [hosting, setHosting] = useState("0.15");
  const [ads, setAds] = useState("0");
  const [etsyAds, setEtsyAds] = useState("0");
  const [conversion, setConversion] = useState("no");
  const [listing, setListing] = useState("yes");
  const [shopId, setShopId] = useState("us");
  const [flatFee, setFlatFee] = useState("0.25");
  const shop = etsyShop(shopId);

  useQueryPrefill((params) => {
    const nextPrice = cleanQueryAmount(params.get("price"));
    const nextQuantity = cleanQueryAmount(params.get("quantity"));
    if (nextPrice) setPrice(nextPrice);
    if (nextQuantity) setQuantity(nextQuantity);
  });

  const result = useMemo(
    () =>
      etsyDigitalProfit({
        price: parseAmount(price),
        salesTax: parseAmount(tax),
        quantitySoldPerMonth: parseAmount(quantity),
        hostingCostPerOrder: parseAmount(hosting),
        offsiteAdsRate: parseAmount(ads) / 100,
        includeListingFee: listing === "yes",
        currencyConversion: conversion === "yes",
        etsyAds: parseAmount(etsyAds),
        shopId,
        processingFixed: parseAmount(flatFee),
      }),
    [price, tax, quantity, hosting, ads, listing, conversion, etsyAds, shopId, flatFee],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <NumberField id="digital-price" label="Download price" prefix="$" value={price} onChange={setPrice} slider={{ min: 1, max: 40, step: 0.5 }} />
        <NumberField id="digital-quantity" label="Quantity sold per month" value={quantity} onChange={setQuantity} slider={{ min: 10, max: 500, step: 5 }} presets={[{ value: "50", label: "50" }, { value: "120", label: "120" }, { value: "250", label: "250" }]} />
        <SelectField
          id="digital-shop"
          label="Shop bank-account country"
          value={shopId}
          onChange={(value) => {
            const next = etsyShop(value);
            setShopId(next.id);
            setFlatFee(next.fixedCurrency === "USD" ? String(next.processingFixed) : "0");
          }}
          options={ETSY_SHOPS.map((item) => ({ value: item.id, label: item.label }))}
        />
        <NumberField
          id="digital-flat-fee"
          label="Flat processing fee in the order currency"
          prefix="$"
          value={flatFee}
          onChange={setFlatFee}
          hint={shop.fixedCurrency === "USD" ? `Etsy publishes ${shop.processingRate * 100}% plus $${shop.processingFixed.toFixed(2)} for this shop.` : `Etsy publishes ${shop.processingRate * 100}% plus ${shop.processingFixed} ${shop.fixedCurrency}. Enter that flat fee after converting it into the currency of this order.`}
        />
        <SelectField id="digital-conversion" label="Currency conversion, 2.5%" value={conversion} onChange={setConversion} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes" }]} />
        <MoreFields title="Sales tax, hosting, ads, and listing fee">
          <NumberField id="digital-tax" label="Sales tax collected" prefix="$" value={tax} onChange={setTax} hint="Processing includes sales tax. The 6.5% transaction fee does not, for a US seller." />
          <NumberField id="digital-hosting" label="Digital file/software hosting cost per order" prefix="$" value={hosting} onChange={setHosting} hint="Storage, delivery software, or a file host, divided by orders. Leave 0 if the file costs nothing to deliver." />
          <NumberField id="digital-ads" label="Offsite Ads rate, if attributed" suffix="%" value={ads} onChange={setAds} slider={{ min: 0, max: 15, step: 1 }} hint="The Offsite Ads fee stops at $100." />
          <NumberField id="digital-etsy-ads" label="Etsy Ads cost per order" prefix="$" value={etsyAds} onChange={setEtsyAds} />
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
        </MoreFields>
      </form>
      <ResultPanel positive={result.monthlyProfit > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Monthly pre-tax self-employment margin</p>
        <p data-result-hero="" className={`font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums md:text-4xl ${result.monthlyProfit < 0 ? "text-destructive" : "text-[#0F5132]"}`}>
          <AnimatedCurrency value={result.monthlyProfit} />
        </p>
        <BreakdownBar net={result.monthlyProfit} taxes={result.hostingCost * parseAmount(quantity)} fees={result.fees * parseAmount(quantity)} taxLabel="Hosting" feeLabel="Etsy fees" />
        <div className="mt-4">
          <ResultRow label="Listing fee" value={moneyExact(result.listingFee)} />
          <ResultRow label="Transaction fee, 6.5%" value={moneyExact(result.transactionFee)} />
          <ResultRow label="Payment processing" value={moneyExact(result.processingFee)} />
          <ResultRow label="Regulatory operating fee" value={moneyExact(result.regulatoryFee)} />
          <ResultRow label="Offsite Ads, capped at $100" value={moneyExact(result.offsiteAdsFee)} />
          <ResultRow label="Currency conversion" value={moneyExact(result.conversionFee)} />
          <ResultRow label="Etsy Ads" value={moneyExact(result.etsyAds)} />
          <ResultRow label="Hosting cost per order" value={moneyExact(result.hostingCost)} />
          <ResultRow label="Net profit on one download" value={moneyExact(result.profit)} />
          <ResultRow label="Fees as a share of price" value={pct(result.feeShare ?? 0)} emphasize />
        </div>
      </ResultPanel>
    </div>
  );
}

export function DoorDashCalculator() {
  const [status, setStatus] = useState<FilingStatus>("single");
  const [base, setBase] = useState("18000");
  const [tips, setTips] = useState("14000");
  const [promo, setPromo] = useState("2200");
  const [hours, setHours] = useState("1200");
  const [available, setAvailable] = useState("1500");
  const [miles, setMiles] = useState("15000");
  const [h1, setH1] = useState("7500");
  const [h2, setH2] = useState("7500");
  const [gallons, setGallons] = useState("536");
  const [gas, setGas] = useState("3.34");
  const [wear, setWear] = useState("0.10");
  const [method, setMethod] = useState("blend");
  const [period, setPeriod] = useState("h2");
  const [other, setOther] = useState("600");
  const [w2, setW2] = useState("0");
  const [stateCode, setStateCode] = useState("FLAT");
  const [stateRate, setStateRate] = useState("4");
  const mileageRate = period === "h1" ? 0.725 : 0.76;
  const result = useMemo(
    () =>
      doordashNet({
        filingStatus: status,
        basePay: parseAmount(base),
        tips: parseAmount(tips),
        promotions: parseAmount(promo),
        activeHours: parseAmount(hours),
        availableHours: parseAmount(available),
        miles: parseAmount(miles),
        milesH1: parseAmount(h1),
        milesH2: parseAmount(h2),
        gallons: parseAmount(gallons),
        gasPrice: parseAmount(gas),
        carCostPerMile: parseAmount(wear),
        deductionMethod: method === "mileage" ? "mileage" : method === "fuel" ? "fuel" : "blend",
        mileageRate,
        otherCosts: parseAmount(other),
        stateRate: parseAmount(stateRate) / 100,
        stateCode,
        w2Wages: parseAmount(w2),
      }),
    [status, base, tips, promo, hours, available, miles, h1, h2, gallons, gas, wear, method, mileageRate, other, stateRate, stateCode, w2],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <SelectField id="dash-status" label="Filing status" value={status} onChange={(value) => setStatus(value as FilingStatus)} options={statuses} />
        <NumberField id="base" label="Base pay" prefix="$" value={base} onChange={setBase} presets={[{ value: "12000", label: "$12k" }, { value: "18000", label: "$18k" }, { value: "30000", label: "$30k" }]} />
        <NumberField id="tips" label="Customer tips" prefix="$" value={tips} onChange={setTips} />
        <NumberField id="promo" label="Peak pay and promotions" prefix="$" value={promo} onChange={setPromo} />
        <NumberField id="dash-hours" label="Active dash hours" value={hours} onChange={setHours} hint="Hours on an active dash, including waits between orders." presets={[{ value: "800", label: "800 hrs" }, { value: "1200", label: "1,200 hrs" }, { value: "1600", label: "1,600 hrs" }]} />
        <NumberField id="dash-miles" label="Delivery miles" value={miles} onChange={setMiles} />
        <NumberField id="gas" label="Gas price per gallon" prefix="$" value={gas} onChange={setGas} hint="Default is the AAA national average of $3.34 on 21 December 2026." slider={{ min: 2, max: 6, step: 0.05 }} />
        <SelectField id="dash-state" label="State" value={stateCode} onChange={setStateCode} options={STATE_OPTIONS} />
        {stateCode === "FLAT" ? <NumberField id="dash-flat" label="Flat state tax rate" suffix="%" value={stateRate} onChange={setStateRate} /> : null}
        <MoreFields title="Miles split, car costs, and other wages">
          <NumberField id="dash-available" label="Hours available, including waiting for an offer" value={available} onChange={setAvailable} hint="Hourly pay uses these hours when you enter them." />
          <NumberField id="dash-h1" label="Miles, January–June" value={h1} onChange={setH1} hint="Used by the full-year mileage blend, at 72.5 cents." />
          <NumberField id="dash-h2" label="Miles, July–December" value={h2} onChange={setH2} hint="Used by the full-year mileage blend, at 76 cents." />
          <NumberField id="gallons" label="Gallons of gas" value={gallons} onChange={setGallons} />
          <NumberField id="wear" label="Other car cost per mile" prefix="$" value={wear} onChange={setWear} hint="Maintenance and tires, separate from gas." />
          <SelectField
            id="dash-method"
            label="Vehicle cost for tax"
            value={method}
            onChange={setMethod}
            options={[
              { value: "blend", label: "Full-year IRS mileage, both 2026 rates" },
              { value: "fuel", label: "Gallons and gas price" },
              { value: "mileage", label: "One IRS mileage rate" },
            ]}
          />
          {method === "mileage" ? (
            <SelectField
              id="dash-period"
              label="IRS mileage rate"
              value={period}
              onChange={setPeriod}
              options={[
                { value: "h1", label: "January–June 2026, 72.5 cents" },
                { value: "h2", label: "July–December 2026, 76 cents" },
              ]}
            />
          ) : null}
          <NumberField id="dash-other" label="Other cash costs" prefix="$" value={other} onChange={setOther} hint="Hot bags, phone share, parking, and tolls." />
          <NumberField id="dash-w2" label="Other W-2 wages" prefix="$" value={w2} onChange={setW2} />
        </MoreFields>
      </form>
      <ResultPanel positive={(result.hourlyAfterTax ?? 0) > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Effective hourly wage after fuel and self-employment tax</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0F5132] md:text-4xl">
          <AnimatedCurrency value={result.hourlyAfterTax ?? 0} digits={2} />
        </p>
        <BreakdownBar net={result.afterTax} taxes={result.totalTax} fees={result.gasCost + result.carWear + parseAmount(other)} feeLabel="Fuel, car wear, and costs" />
        <div className="mt-4">
          <ResultRow label="Total DoorDash pay" value={money(result.payouts)} />
          <ResultRow label="Fuel cost" value={moneyExact(result.gasCost)} />
          <ResultRow label="Other car cost" value={moneyExact(result.carWear)} />
          <ResultRow label="Cash left after fuel, car wear, and other costs" value={money(result.cashProfit)} />
          <ResultRow label="Vehicle amount used for tax" value={moneyExact(result.vehicleDeduction)} />
          <ResultRow label="Qualified tips deduction" value={moneyExact(result.tipsDeduction)} />
          <ResultRow label="Profit used for tax" value={money(result.taxProfit)} />
          <ResultRow label="Self-employment tax" value={moneyExact(result.seTax)} />
          <ResultRow label="Total estimated tax" value={moneyExact(result.totalTax)} />
          <ResultRow label="Hourly cash after fuel and car wear" value={moneyExact(result.hourlyAfterFuel ?? 0)} />
          <ResultRow label="Hourly wage after costs and tax" value={moneyExact(result.hourlyAfterTax ?? 0)} emphasize />
        </div>
      </ResultPanel>
    </div>
  );
}
