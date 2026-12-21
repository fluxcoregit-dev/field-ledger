"use client";

import { useMemo, useState } from "react";
import { BreakdownBar, MoreFields, NumberField, ResultRow, parseAmount } from "@/components/fields";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { ResultPanel } from "@/components/calculator/ResultPanel";
import { calculateAirbnb } from "@/lib/calculators/airbnb";
import { money, moneyExact, pct } from "@/lib/format";

export function AirbnbCalculator() {
  const [price, setPrice] = useState("400000");
  const [down, setDown] = useState("25");
  const [closing, setClosing] = useState("8000");
  const [furnishing, setFurnishing] = useState("25000");
  const [rate, setRate] = useState("7.15");
  const [years, setYears] = useState("30");
  const [nightly, setNightly] = useState("220");
  const [occupancy, setOccupancy] = useState("55");
  const [stay, setStay] = useState("3");
  const [cleanFee, setCleanFee] = useState("120");
  const [cleanCost, setCleanCost] = useState("120");
  const [hostFee, setHostFee] = useState("15.5");
  const [mgmt, setMgmt] = useState("0");
  const [maint, setMaint] = useState("5");
  const [supplies, setSupplies] = useState("3");
  const [tax, setTax] = useState("4800");
  const [insurance, setInsurance] = useState("2200");
  const [utilities, setUtilities] = useState("350");
  const [hoa, setHoa] = useState("0");
  const [other, setOther] = useState("1200");
  const [basis, setBasis] = useState("300000");
  const [peakRate, setPeakRate] = useState("0");
  const [peakOcc, setPeakOcc] = useState("0");
  const [peakNights, setPeakNights] = useState("0");

  const result = useMemo(
    () =>
      calculateAirbnb({
        purchasePrice: parseAmount(price),
        downPaymentPct: parseAmount(down) / 100,
        closingCosts: parseAmount(closing),
        furnishing: parseAmount(furnishing),
        interestRate: parseAmount(rate) / 100,
        loanYears: parseAmount(years),
        nightlyRate: parseAmount(nightly),
        occupancy: parseAmount(occupancy) / 100,
        avgStayNights: parseAmount(stay),
        cleaningFeeCharged: parseAmount(cleanFee),
        cleaningCost: parseAmount(cleanCost),
        hostFeeRate: parseAmount(hostFee) / 100,
        managementRate: parseAmount(mgmt) / 100,
        maintenanceRate: parseAmount(maint) / 100,
        suppliesRate: parseAmount(supplies) / 100,
        propertyTax: parseAmount(tax),
        insurance: parseAmount(insurance),
        utilitiesMonthly: parseAmount(utilities),
        hoaMonthly: parseAmount(hoa),
        otherAnnual: parseAmount(other),
        buildingBasis: parseAmount(basis),
        peakNightlyRate: parseAmount(peakRate),
        peakOccupancy: parseAmount(peakOcc) / 100,
        peakNights: parseAmount(peakNights),
      }),
    [price, down, closing, furnishing, rate, years, nightly, occupancy, stay, cleanFee, cleanCost, hostFee, mgmt, maint, supplies, tax, insurance, utilities, hoa, other, basis, peakRate, peakOcc, peakNights],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <NumberField id="price" label="Purchase price" prefix="$" value={price} onChange={setPrice} />
        <NumberField id="down" label="Down payment" suffix="%" value={down} onChange={setDown} />
        <NumberField id="rate" label="Mortgage rate" suffix="%" value={rate} onChange={setRate} hint="Default 7.15% is the Freddie Mac 30-year average on 17 December 2026. An investment loan is often higher." />
        <NumberField id="nightly" label="Average nightly rate" prefix="$" value={nightly} onChange={setNightly} slider={{ min: 50, max: 600, step: 5 }} presets={[{ value: "150", label: "$150" }, { value: "220", label: "$220" }, { value: "300", label: "$300" }]} />
        <NumberField id="occ" label="Shoulder-season occupancy" suffix="%" value={occupancy} onChange={setOccupancy} hint="Used for the whole year when peak nights are 0. This page does not pull local listing comps." slider={{ min: 20, max: 90, step: 1 }} />
        <NumberField id="host" label="Host fee" suffix="%" value={hostFee} onChange={setHostFee} hint="15.5% is the host-only fee many US hosts now pay. Use 3% if you are still on a split fee." />
        <NumberField id="ptax" label="Property tax per year" prefix="$" value={tax} onChange={setTax} />
        <NumberField id="ins" label="Insurance per year" prefix="$" value={insurance} onChange={setInsurance} />
        <MoreFields title="Purchase costs, peak season, and operating details">
          <NumberField id="closing" label="Closing costs" prefix="$" value={closing} onChange={setClosing} />
          <NumberField id="furnishing" label="Furnishing and setup" prefix="$" value={furnishing} onChange={setFurnishing} />
          <NumberField id="years" label="Loan term" suffix="years" value={years} onChange={setYears} />
          <NumberField id="peak-nights" label="Peak-season nights" value={peakNights} onChange={setPeakNights} hint="Leave 0 to use one occupancy and one nightly rate for the year." />
          <NumberField id="peak-rate" label="Peak nightly rate" prefix="$" value={peakRate} onChange={setPeakRate} />
          <NumberField id="peak-occ" label="Peak occupancy" suffix="%" value={peakOcc} onChange={setPeakOcc} />
          <NumberField id="basis" label="Building basis for depreciation" prefix="$" value={basis} onChange={setBasis} hint="Depreciation uses this basis divided by 27.5 years. Land is not depreciated." />
          <NumberField id="stay" label="Average stay" suffix="nights" value={stay} onChange={setStay} />
          <NumberField id="clean-fee" label="Cleaning fee charged" prefix="$" value={cleanFee} onChange={setCleanFee} />
          <NumberField id="clean-cost" label="Cleaning cost per turn" prefix="$" value={cleanCost} onChange={setCleanCost} />
          <NumberField id="mgmt" label="Management" suffix="%" value={mgmt} onChange={setMgmt} />
          <NumberField id="maint" label="Maintenance reserve" suffix="%" value={maint} onChange={setMaint} />
          <NumberField id="supplies" label="Supplies" suffix="%" value={supplies} onChange={setSupplies} />
          <NumberField id="util" label="Utilities per month" prefix="$" value={utilities} onChange={setUtilities} />
          <NumberField id="hoa" label="HOA per month" prefix="$" value={hoa} onChange={setHoa} />
          <NumberField id="other" label="Other annual costs" prefix="$" value={other} onChange={setOther} />
        </MoreFields>
      </form>
      <ResultPanel positive={result.cashFlow > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Annual cash flow after debt</p>
        <p data-result-hero="" className={`font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums md:text-4xl ${result.cashFlow < 0 ? "text-destructive" : "text-[#0F5132]"}`}>
          <AnimatedCurrency value={result.cashFlow} />
        </p>
        <BreakdownBar net={result.cashFlow} taxes={result.operatingCosts} fees={result.monthlyMortgage * 12} taxLabel="Operating costs" feeLabel="Debt service" />
        <div className="mt-4">
          <ResultRow label="Gross booking revenue" value={money(result.grossRevenue)} />
          <ResultRow label="Operating costs" value={money(result.operatingCosts)} />
          <ResultRow label="Net operating income" value={money(result.noi)} />
          <ResultRow label="Monthly mortgage" value={moneyExact(result.monthlyMortgage)} />
          <ResultRow label="Cash invested" value={money(result.cashInvested)} />
          <ResultRow label="Cap rate" value={pct(result.capRate ?? 0)} />
          <ResultRow label="Cash-on-cash return" value={pct(result.cashOnCash ?? 0)} emphasize />
          <ResultRow label="Break-even occupancy" value={pct(result.breakEvenOccupancy ?? 0)} />
          <ResultRow label="Annual depreciation" value={money(result.depreciation)} />
          <ResultRow label="NOI minus depreciation" value={money(result.taxableIncome)} />
        </div>
      </ResultPanel>
    </div>
  );
}
