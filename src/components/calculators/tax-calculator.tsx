"use client";

import { useMemo, useState } from "react";
import { BreakdownBar, NumberField, ResultRow, SelectField, parseAmount } from "@/components/fields";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { ResultPanel } from "@/components/calculator/ResultPanel";
import { moneyExact, pct } from "@/lib/format";
import { cleanQueryAmount, useQueryPrefill } from "@/lib/query-prefill";
import { estimateFederalTax, type FilingStatus } from "@/lib/tax-2026";

const statuses = [
  { value: "single", label: "Single" },
  { value: "mfj", label: "Married filing jointly" },
  { value: "hoh", label: "Head of household" },
  { value: "mfs", label: "Married filing separately" },
];

export function TaxCalculator() {
  const [status, setStatus] = useState<FilingStatus>("single");
  const [profit, setProfit] = useState("80000");
  const [w2, setW2] = useState("0");
  const [other, setOther] = useState("0");
  const [withholding, setWithholding] = useState("0");
  const [paid, setPaid] = useState("0");
  const [stateRate, setStateRate] = useState("0");
  const [qbi, setQbi] = useState("yes");

  useQueryPrefill((params) => {
    const next = cleanQueryAmount(params.get("profit"));
    if (next) setProfit(next);
  });

  const result = useMemo(
    () =>
      estimateFederalTax({
        filingStatus: status,
        netProfit: parseAmount(profit),
        w2Wages: parseAmount(w2),
        otherIncome: parseAmount(other),
        federalWithholding: parseAmount(withholding),
        estimatedPaymentsMade: parseAmount(paid),
        stateRate: parseAmount(stateRate) / 100,
        applyQbi: qbi === "yes",
        materiallyParticipates: true,
      }),
    [status, profit, w2, other, withholding, paid, stateRate, qbi],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <SelectField id="status" label="Filing status" value={status} onChange={(value) => setStatus(value as FilingStatus)} options={statuses} />
        <NumberField id="profit" label="Schedule C net profit" prefix="$" value={profit} onChange={setProfit} hint="Income minus business expenses, not gross 1099 totals." slider={{ min: 0, max: 250000, step: 1000 }} presets={[{ value: "80000", label: "$80k" }, { value: "120000", label: "$120k" }, { value: "160000", label: "$160k" }]} />
        <NumberField id="w2" label="W-2 wages, if any" prefix="$" value={w2} onChange={setW2} hint="Social Security wages already taxed at a job reduce the SE wage base." />
        <NumberField id="other" label="Other taxable income" prefix="$" value={other} onChange={setOther} />
        <NumberField id="withholding" label="Federal tax already withheld" prefix="$" value={withholding} onChange={setWithholding} />
        <NumberField id="paid" label="Estimated payments already made" prefix="$" value={paid} onChange={setPaid} />
        <NumberField id="state" label="Rough state income tax rate" suffix="%" value={stateRate} onChange={setStateRate} hint="Optional. This is a flat estimate, not a state form." slider={{ min: 0, max: 13, step: 0.5 }} />
        <SelectField
          id="qbi"
          label="Apply simplified QBI deduction"
          value={qbi}
          onChange={setQbi}
          options={[
            { value: "yes", label: "Yes, if income is under the 2026 threshold" },
            { value: "no", label: "No" },
          ]}
        />
      </form>
      <ResultPanel positive={Math.max(0, parseAmount(profit) + parseAmount(w2) + parseAmount(other) - result.totalTax) > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Estimated 2026 tax still to pay</p>
        <p data-result-hero="" className="mt-1 font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#141413] md:text-4xl">
          <AnimatedCurrency value={result.remaining} digits={2} />
        </p>
        <BreakdownBar
          net={Math.max(0, parseAmount(profit) + parseAmount(w2) + parseAmount(other) - result.totalTax)}
          taxes={result.incomeTax + result.stateTax}
          fees={result.se.seTax + result.se.additionalMedicare}
          netLabel="Income left"
          taxLabel="Income tax"
          feeLabel="Self-employment tax"
        />
        <p className="mt-2 font-sans text-sm font-normal leading-[1.4] text-muted-foreground">About <span className="font-mono text-[15px] font-medium leading-none tabular-nums">{moneyExact(result.quarterly)}</span> per remaining quarterly payment if you split the balance four ways.</p>
        <div className="mt-5 rounded-md border border-stone-300 bg-[#f3f2ee] p-4 text-foreground">
          <ResultRow label="Self-employment tax" value={moneyExact(result.se.seTax)} />
          <ResultRow label="Social Security portion" value={moneyExact(result.se.socialSecurity)} />
          <ResultRow label="Medicare portion" value={moneyExact(result.se.medicare)} />
          <ResultRow label="Additional Medicare Tax" value={moneyExact(result.se.additionalMedicare)} />
          <ResultRow label="Deductible half of SE tax" value={moneyExact(result.se.deductibleHalf)} />
          <ResultRow label="QBI deduction" value={result.qbiLimited ? "Limited — see notes" : moneyExact(result.qbiDeduction)} />
          <ResultRow label="Federal income tax" value={moneyExact(result.incomeTax)} />
          <ResultRow label="Rough state tax" value={moneyExact(result.stateTax)} />
          <ResultRow label="Total estimated tax" value={moneyExact(result.totalTax)} emphasize />
          <ResultRow label="Effective rate on income entered" value={pct(result.effectiveRateOnProfit)} />
        </div>
      </ResultPanel>
    </div>
  );
}
