"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { BreakdownBar, MoreFields, NumberField, ResultRow, SelectField, parseAmount } from "@/components/fields";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { ResultPanel } from "@/components/calculator/ResultPanel";
import { moneyExact, pct } from "@/lib/format";
import { cleanQueryAmount, useQueryPrefill } from "@/lib/query-prefill";
import { STATE_OPTIONS } from "@/lib/state-tax-2026";
import { estimateFederalTax, type FilingStatus } from "@/lib/tax-2026";

const statuses = [
  { value: "single", label: "Single" },
  { value: "mfj", label: "Married filing jointly" },
  { value: "hoh", label: "Head of household" },
  { value: "mfs", label: "Married filing separately" },
];

export function TaxCalculator() {
  const asOf = useSyncExternalStore(
    () => () => {},
    () => new Date().toISOString().slice(0, 10),
    () => "2026-12-21",
  );
  const [status, setStatus] = useState<FilingStatus>("single");
  const [profit, setProfit] = useState("80000");
  const [w2, setW2] = useState("0");
  const [other, setOther] = useState("0");
  const [withholding, setWithholding] = useState("0");
  const [paid, setPaid] = useState("0");
  const [stateCode, setStateCode] = useState("");
  const [stateRate, setStateRate] = useState("0");
  const [qbi, setQbi] = useState("yes");
  const [sstb, setSstb] = useState("no");
  const [wages, setWages] = useState("0");
  const [ubia, setUbia] = useState("0");
  const [health, setHealth] = useState("0");
  const [retirement, setRetirement] = useState("0");
  const [tips, setTips] = useState("0");
  const [priorTax, setPriorTax] = useState("0");
  const [priorAgi, setPriorAgi] = useState("0");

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
        stateCode,
        stateRate: parseAmount(stateRate) / 100,
        applyQbi: qbi === "yes",
        materiallyParticipates: true,
        specifiedService: sstb === "yes",
        qbiWages: parseAmount(wages),
        ubia: parseAmount(ubia),
        healthInsurance: parseAmount(health),
        retirementContribution: parseAmount(retirement),
        qualifiedTips: parseAmount(tips),
        priorYearTax: parseAmount(priorTax),
        priorYearAgi: parseAmount(priorAgi),
        asOf,
      }),
    [status, profit, w2, other, withholding, paid, stateCode, stateRate, qbi, sstb, wages, ubia, health, retirement, tips, priorTax, priorAgi, asOf],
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
        <NumberField id="health" label="Self-employed health insurance" prefix="$" value={health} onChange={setHealth} hint="Deducted before income tax. It does not reduce self-employment tax." />
        <NumberField id="retirement" label="SEP or solo 401(k) contribution" prefix="$" value={retirement} onChange={setRetirement} hint="Enter the deductible contribution. Stay within the plan limit for your profit." />
        <NumberField id="tips" label="Qualified tips" prefix="$" value={tips} onChange={setTips} hint="Income-tax deduction only, up to $25,000. Married filing separately cannot claim it." />
        <SelectField id="state" label="State" value={stateCode} onChange={setStateCode} options={STATE_OPTIONS} />
        {stateCode === "FLAT" ? (
          <NumberField id="state-rate" label="Flat state income tax rate" suffix="%" value={stateRate} onChange={setStateRate} hint="Used only when you choose a flat rate. The state schedules are the default." slider={{ min: 0, max: 13, step: 0.5 }} />
        ) : null}
        <MoreFields title="QBI details and last year’s tax">
          <SelectField
            id="qbi"
            label="Apply the QBI deduction"
            value={qbi}
            onChange={setQbi}
            options={[
              { value: "yes", label: "Yes, including the 2026 phase-in" },
              { value: "no", label: "No" },
            ]}
          />
          <SelectField
            id="sstb"
            label="Specified service business"
            value={sstb}
            onChange={setSstb}
            options={[
              { value: "no", label: "No" },
              { value: "yes", label: "Yes, such as consulting, law, or health" },
            ]}
          />
          <NumberField id="qbi-wages" label="W-2 wages paid by the business" prefix="$" value={wages} onChange={setWages} hint="Used only above the QBI threshold. A sole proprietor with no employees can leave 0." />
          <NumberField id="ubia" label="Unadjusted basis of qualified property" prefix="$" value={ubia} onChange={setUbia} />
          <NumberField id="prior-tax" label="Last year’s total federal tax" prefix="$" value={priorTax} onChange={setPriorTax} hint="Optional. Used for the 100% or 110% safe harbor." />
          <NumberField id="prior-agi" label="Last year’s adjusted gross income" prefix="$" value={priorAgi} onChange={setPriorAgi} hint="If last year’s AGI was over $150,000, the prior-year safe harbor is 110%." />
        </MoreFields>
      </form>
      <ResultPanel positive={Math.max(0, parseAmount(profit) + parseAmount(w2) + parseAmount(other) - result.totalTax) > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Safe-harbor amount for the next due date, {result.nextDueDate}</p>
        <p data-result-hero="" className="mt-1 font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#141413] md:text-4xl">
          <AnimatedCurrency value={result.safeHarborPayment} digits={2} />
        </p>
        <BreakdownBar
          net={Math.max(0, parseAmount(profit) + parseAmount(w2) + parseAmount(other) - result.totalTax)}
          taxes={result.incomeTax + result.stateTax}
          fees={result.se.seTax + result.se.additionalMedicare}
          netLabel="Income left"
          taxLabel="Income tax"
          feeLabel="Self-employment tax"
        />
        <p className="mt-2 font-sans text-sm font-normal leading-[1.4] text-muted-foreground">
          {result.installmentsLeft} estimated-tax date{result.installmentsLeft === 1 ? "" : "s"} left. Tax still unpaid after withholding and payments already made is {moneyExact(result.remaining)}.
        </p>
        <div className="mt-5 rounded-md border border-stone-300 bg-[#f3f2ee] p-4 text-foreground">
          <ResultRow label="Self-employment tax" value={moneyExact(result.se.seTax)} />
          <ResultRow label="Social Security portion" value={moneyExact(result.se.socialSecurity)} />
          <ResultRow label="Medicare portion" value={moneyExact(result.se.medicare)} />
          <ResultRow label="Additional Medicare Tax" value={moneyExact(result.se.additionalMedicare)} />
          <ResultRow label="Deductible half of SE tax" value={moneyExact(result.se.deductibleHalf)} />
          <ResultRow label="QBI deduction" value={moneyExact(result.qbiDeduction)} />
          <ResultRow label="Qualified tips deduction" value={moneyExact(result.tipsDeduction)} />
          <ResultRow label="Federal income tax" value={moneyExact(result.incomeTax)} />
          <ResultRow label={result.stateLabel} value={moneyExact(result.stateTax)} />
          <ResultRow label="Total estimated tax" value={moneyExact(result.totalTax)} emphasize />
          <ResultRow label="Safe-harbor amount for the year" value={moneyExact(result.safeHarborRequired)} />
          <ResultRow label="Effective rate on income entered" value={pct(result.effectiveRateOnProfit)} />
        </div>
        {result.qbiLimited ? (
          <p className="mt-3 text-xs leading-5 text-muted-foreground">Taxable income is above the 2026 QBI threshold, so the deduction uses the phase-in, wages, property, and whether the work is a specified service.</p>
        ) : null}
      </ResultPanel>
    </div>
  );
}
