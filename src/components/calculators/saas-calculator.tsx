"use client";

import { useMemo, useState } from "react";
import { BreakdownBar, MoreFields, NumberField, ResultRow, parseAmount } from "@/components/fields";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { ResultPanel } from "@/components/calculator/ResultPanel";
import { calculateSaas } from "@/lib/calculators/saas";
import { money, pct } from "@/lib/format";

export function SaasCalculator() {
  const [startingMrr, setStartingMrr] = useState("10000");
  const [newMrr, setNewMrr] = useState("2000");
  const [expansionMrr, setExpansionMrr] = useState("500");
  const [contractionMrr, setContractionMrr] = useState("200");
  const [churnedMrr, setChurnedMrr] = useState("800");
  const [startingCustomers, setStartingCustomers] = useState("100");
  const [lostCustomers, setLostCustomers] = useState("8");
  const [newCustomers, setNewCustomers] = useState("20");
  const [margin, setMargin] = useState("80");
  const [cac, setCac] = useState("0");

  const result = useMemo(
    () =>
      calculateSaas({
        startingMrr: parseAmount(startingMrr),
        newMrr: parseAmount(newMrr),
        expansionMrr: parseAmount(expansionMrr),
        contractionMrr: parseAmount(contractionMrr),
        churnedMrr: parseAmount(churnedMrr),
        startingCustomers: parseAmount(startingCustomers),
        lostCustomers: parseAmount(lostCustomers),
        newCustomers: parseAmount(newCustomers),
        grossMargin: parseAmount(margin) / 100,
        cac: parseAmount(cac),
      }),
    [startingMrr, newMrr, expansionMrr, contractionMrr, churnedMrr, startingCustomers, lostCustomers, newCustomers, margin, cac],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <NumberField id="start-mrr" label="Starting MRR" prefix="$" value={startingMrr} onChange={setStartingMrr} presets={[{ value: "5000", label: "$5k" }, { value: "10000", label: "$10k" }, { value: "25000", label: "$25k" }]} />
        <NumberField id="new-mrr" label="New MRR" prefix="$" value={newMrr} onChange={setNewMrr} />
        <NumberField id="churn-mrr" label="Churned MRR" prefix="$" value={churnedMrr} onChange={setChurnedMrr} />
        <NumberField id="start-cust" label="Customers at start" value={startingCustomers} onChange={setStartingCustomers} />
        <NumberField id="lost-cust" label="Customers lost" value={lostCustomers} onChange={setLostCustomers} />
        <MoreFields title="Expansion, margin, and acquisition cost">
          <NumberField id="exp-mrr" label="Expansion MRR" prefix="$" value={expansionMrr} onChange={setExpansionMrr} hint="Upgrades and seat adds from customers you already had." />
          <NumberField id="con-mrr" label="Contraction MRR" prefix="$" value={contractionMrr} onChange={setContractionMrr} hint="Downgrades. Enter as a positive number." />
          <NumberField id="new-cust" label="New customers" value={newCustomers} onChange={setNewCustomers} />
          <NumberField id="margin" label="Gross margin" suffix="%" value={margin} onChange={setMargin} />
          <NumberField id="cac" label="Customer acquisition cost" prefix="$" value={cac} onChange={setCac} />
        </MoreFields>
      </form>
      <ResultPanel positive={result.netNewMrr > 0} badge="Net Advantage">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Ending MRR</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0F5132] md:text-4xl">
          <AnimatedCurrency value={result.endingMrr} />
        </p>
        <BreakdownBar net={result.endingMrr} taxes={parseAmount(churnedMrr) + parseAmount(contractionMrr)} fees={0} netLabel="Ending MRR" taxLabel="Churn and contraction" feeLabel="Other" />
        <div className="mt-4">
          <ResultRow label="ARR run rate" value={money(result.arr)} />
          <ResultRow label="Net new MRR" value={money(result.netNewMrr)} />
          <ResultRow label="Customer churn" value={pct(result.customerChurn ?? 0)} />
          <ResultRow label="Annualized customer churn" value={pct(result.annualizedCustomerChurn ?? 0)} />
          <ResultRow label="Gross revenue churn" value={pct(result.grossRevenueChurn ?? 0)} />
          <ResultRow label="Net revenue churn" value={pct(result.netRevenueChurn ?? 0)} />
          <ResultRow label="Gross revenue retention" value={pct(result.grr ?? 0)} />
          <ResultRow label="Net revenue retention" value={pct(result.nrr ?? 0)} emphasize />
          <ResultRow label="Average revenue per account" value={money(result.arpa ?? 0)} />
          <ResultRow label="Simple lifetime value" value={money(result.simpleLtv ?? 0)} />
          <ResultRow label="Lifetime value after gross margin" value={money(result.marginLtv ?? 0)} />
          <ResultRow label="CAC payback" value={result.cacPaybackMonths === null ? "Enter CAC" : `${result.cacPaybackMonths.toFixed(1)} months`} emphasize />
          <p className="pt-2 text-xs leading-5 text-muted-foreground">{result.churnBenchmark}</p>
          <p className="text-xs leading-5 text-muted-foreground">{result.nrrBenchmark}</p>
        </div>
      </ResultPanel>
    </div>
  );
}
