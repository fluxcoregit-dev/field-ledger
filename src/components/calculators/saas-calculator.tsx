"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultRow, parseAmount } from "@/components/fields";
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
      }),
    [startingMrr, newMrr, expansionMrr, contractionMrr, churnedMrr, startingCustomers, lostCustomers, newCustomers],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form className="grid gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <NumberField id="start-mrr" label="Starting MRR" prefix="$" value={startingMrr} onChange={setStartingMrr} />
        <NumberField id="new-mrr" label="New MRR" prefix="$" value={newMrr} onChange={setNewMrr} />
        <NumberField id="exp-mrr" label="Expansion MRR" prefix="$" value={expansionMrr} onChange={setExpansionMrr} hint="Upgrades and seat adds from customers you already had." />
        <NumberField id="con-mrr" label="Contraction MRR" prefix="$" value={contractionMrr} onChange={setContractionMrr} hint="Downgrades. Enter as a positive number." />
        <NumberField id="churn-mrr" label="Churned MRR" prefix="$" value={churnedMrr} onChange={setChurnedMrr} />
        <NumberField id="start-cust" label="Customers at start" value={startingCustomers} onChange={setStartingCustomers} />
        <NumberField id="lost-cust" label="Customers lost" value={lostCustomers} onChange={setLostCustomers} />
        <NumberField id="new-cust" label="New customers" value={newCustomers} onChange={setNewCustomers} />
      </form>
      <aside className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <p className="text-sm text-muted-foreground">Ending MRR</p>
        <p className="font-heading text-4xl text-primary">{money(result.endingMrr)}</p>
        <div className="mt-4">
          <ResultRow label="ARR run rate" value={money(result.arr)} />
          <ResultRow label="Net new MRR" value={money(result.netNewMrr)} />
          <ResultRow label="Customer churn" value={result.customerChurn === null ? "—" : pct(result.customerChurn)} />
          <ResultRow label="Annualized customer churn" value={result.annualizedCustomerChurn === null ? "—" : pct(result.annualizedCustomerChurn)} />
          <ResultRow label="Gross revenue churn" value={result.grossRevenueChurn === null ? "—" : pct(result.grossRevenueChurn)} />
          <ResultRow label="Net revenue churn" value={result.netRevenueChurn === null ? "—" : pct(result.netRevenueChurn)} />
          <ResultRow label="Gross revenue retention" value={result.grr === null ? "—" : pct(result.grr)} />
          <ResultRow label="Net revenue retention" value={result.nrr === null ? "—" : pct(result.nrr)} emphasize />
          <ResultRow label="Average revenue per account" value={result.arpa === null ? "—" : money(result.arpa)} />
          <ResultRow label="Simple lifetime value" value={result.simpleLtv === null ? "—" : money(result.simpleLtv)} />
        </div>
      </aside>
    </div>
  );
}
