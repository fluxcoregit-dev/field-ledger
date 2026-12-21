"use client";

import { useMemo, useState } from "react";
import { BreakdownBar, MoreFields, NumberField, ResultRow, ResultSection, SelectField, parseAmount } from "@/components/fields";
import { AnimatedCurrency } from "@/components/AnimatedCurrency";
import { ResultPanel } from "@/components/calculator/ResultPanel";
import { compareOffers, rideshareNet, sCorpSavings, solveFreelanceRate } from "@/lib/calculators/compare";
import { STATE_OPTIONS } from "@/lib/state-tax-2026";
import { calculateEtsy, ETSY_SHOPS, etsyShop } from "@/lib/calculators/etsy";
import { money, moneyExact, num, pct, wholeDollars } from "@/lib/format";
import { cleanQueryAmount, useQueryPrefill } from "@/lib/query-prefill";
import type { FilingStatus } from "@/lib/tax-2026";

const statuses = [
  { value: "single", label: "Single" },
  { value: "mfj", label: "Married filing jointly" },
  { value: "hoh", label: "Head of household" },
  { value: "mfs", label: "Married filing separately" },
];

export function OfferCalculator() {
  const [status, setStatus] = useState<FilingStatus>("single");
  const [salary, setSalary] = useState("90000");
  const [benefits, setBenefits] = useState("0");
  const [healthBenefit, setHealthBenefit] = useState("9000");
  const [match, setMatch] = useState("3000");
  const [unpaid, setUnpaid] = useState("3");
  const [contract, setContract] = useState("120000");
  const [expenses, setExpenses] = useState("6000");
  const [health, setHealth] = useState("9000");
  const [stateCode, setStateCode] = useState("FLAT");
  const [stateRate, setStateRate] = useState("5");
  const [sstb, setSstb] = useState("no");
  const [hours, setHours] = useState("40");

  useQueryPrefill((params) => {
    const nextSalary = cleanQueryAmount(params.get("salary"));
    const nextContract = cleanQueryAmount(params.get("contract"));
    const nextBenefits = cleanQueryAmount(params.get("benefits"));
    const nextExpenses = cleanQueryAmount(params.get("expenses"));
    if (nextSalary) setSalary(nextSalary);
    if (nextContract) setContract(nextContract);
    if (nextBenefits) setBenefits(nextBenefits);
    if (nextExpenses) setExpenses(nextExpenses);
  });

  const salaryAmount = wholeDollars(parseAmount(salary));
  const benefitsAmount = wholeDollars(parseAmount(benefits));
  const contractAmount = wholeDollars(parseAmount(contract));
  const expensesAmount = wholeDollars(parseAmount(expenses));
  const result = useMemo(
    () =>
      compareOffers({
        filingStatus: status,
        w2Salary: salaryAmount,
        w2Benefits: benefitsAmount,
        healthBenefit: parseAmount(healthBenefit),
        retirementMatch: parseAmount(match),
        unpaidWeeks: parseAmount(unpaid),
        contractorPay: contractAmount,
        contractorExpenses: expensesAmount,
        contractorHealth: parseAmount(health),
        stateRate: parseAmount(stateRate) / 100,
        stateCode,
        specifiedService: sstb === "yes",
        hoursPerWeek: parseAmount(hours),
      }),
    [status, salaryAmount, benefitsAmount, healthBenefit, match, unpaid, contractAmount, expensesAmount, health, stateRate, stateCode, sstb, hours],
  );

  const w2Fica = wholeDollars(result.w2Fica);
  const w2Federal = wholeDollars(result.w2IncomeTax);
  const w2State = wholeDollars(result.w2StateTax);
  const w2Package = result.w2TakeHome;
  const contractorProfit = result.contractorProfit;
  const contractorSeTax = wholeDollars(result.contractorSeTax);
  const contractorIncomeTax = wholeDollars(result.contractorIncomeTax + result.contractorStateTax);
  const contractorTakeHome = result.contractorTakeHome;
  const gap = result.gap;
  const contractorAhead = gap > 0;
  const w2Ahead = gap < 0;

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start items-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <SelectField id="offer-status" label="Filing status" value={status} onChange={(value) => setStatus(value as FilingStatus)} options={statuses} />
        <NumberField id="salary" label="W-2 salary" prefix="$" value={salary} onChange={setSalary} presets={[{ value: "80000", label: "$80k" }, { value: "120000", label: "$120k" }, { value: "160000", label: "$160k" }]} />
        <NumberField id="contract" label="1099 contract pay if you work all 52 weeks" prefix="$" value={contract} onChange={setContract} presets={[{ value: "80000", label: "$80k" }, { value: "120000", label: "$120k" }, { value: "160000", label: "$160k" }]} />
        <NumberField id="unpaid" label="Unpaid weeks off on the contract" value={unpaid} onChange={setUnpaid} hint="Contract pay is reduced for weeks you would not bill." />
        <NumberField id="expenses" label="Contractor business expenses" prefix="$" value={expenses} onChange={setExpenses} />
        <SelectField id="offer-state" label="State" value={stateCode} onChange={setStateCode} options={STATE_OPTIONS} />
        {stateCode === "FLAT" ? <NumberField id="offer-flat" label="Flat state tax rate" suffix="%" value={stateRate} onChange={setStateRate} /> : null}
        <MoreFields title="Benefits, hours, and health insurance">
          <NumberField id="health-benefit" label="W-2 health insurance paid by the employer" prefix="$" value={healthBenefit} onChange={setHealthBenefit} hint="Counted as a benefit, not as cash you can spend." />
          <NumberField id="match" label="W-2 retirement match" prefix="$" value={match} onChange={setMatch} />
          <NumberField id="benefits" label="Other W-2 benefits" prefix="$" value={benefits} onChange={setBenefits} />
          <NumberField id="hours-week" label="Hours per week" value={hours} onChange={setHours} />
          <NumberField id="contractor-health" label="Health insurance the contractor pays" prefix="$" value={health} onChange={setHealth} />
          <SelectField id="offer-sstb" label="Specified service contract" value={sstb} onChange={setSstb} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes" }]} />
        </MoreFields>
      </form>
      <ResultPanel positive={contractorAhead} badge="Net Advantage">
        <p data-result-kicker="" className={`font-sans text-sm font-semibold leading-[1.4] ${contractorAhead ? "text-[#0F5132]" : w2Ahead ? "text-amber-800" : "text-muted-foreground"}`}>
          {contractorAhead
            ? `1099 take-home minus W-2 package: +${money(gap)}`
            : w2Ahead
              ? `W-2 package beats 1099 by ${money(-gap)}`
              : "1099 take-home and W-2 package match"}
        </p>
        <p data-result-hero="" className={`font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums md:text-4xl ${contractorAhead ? "text-[#0F5132]" : w2Ahead ? "text-amber-800" : "text-foreground"}`}>
          <AnimatedCurrency value={contractorAhead ? gap : w2Ahead ? -gap : 0} prefix={contractorAhead ? "+" : ""} />
        </p>
        <BreakdownBar net={contractorTakeHome} taxes={contractorIncomeTax} fees={contractorSeTax + expensesAmount} />
        <div className="mt-4">
          <ResultSection title="W-2 Breakdown" />
          <ResultRow label="W-2 salary" value={money(salaryAmount)} />
          <ResultRow label="W-2 employee FICA" value={money(w2Fica)} />
          <ResultRow label="W-2 federal income tax" value={money(w2Federal)} />
          <ResultRow label="W-2 state income tax" value={money(w2State)} />
          <ResultRow label="W-2 cash after tax" value={money(result.w2Cash)} />
          <ResultRow label="W-2 benefits kept separate from cash" value={money(result.benefitValue)} />
          <ResultRow label="W-2 package after tax + benefits" value={money(w2Package)} emphasize />
          <div className="my-3 border-t border-border" />
          <ResultSection title="1099 Breakdown" />
          <ResultRow label="1099 contract pay after unpaid weeks" value={money(result.contractorPay)} />
          <ResultRow label="Contractor business expenses" value={money(expensesAmount)} />
          <ResultRow label="1099 net profit (after expenses)" value={money(contractorProfit)} />
          <ResultRow label="Contractor health insurance" value={money(result.contractorHealth)} />
          <ResultRow label="1099 QBI deduction" value={money(result.contractorQbi)} />
          <ResultRow label="1099 self-employment tax" value={money(contractorSeTax)} />
          <ResultRow label="1099 federal & state income tax" value={money(contractorIncomeTax)} />
          <ResultRow label="Break-even contract pay" value={money(result.breakEvenAnnual)} />
          <ResultRow label="Break-even hourly rate" value={moneyExact(result.breakEvenHourly ?? 0)} />
          <p className="pb-1 text-xs leading-5 text-muted-foreground">
            Income tax uses the deductible half of self-employment tax and the QBI deduction when it applies.
          </p>
          <ResultRow label="1099 take-home after estimated tax" value={money(contractorTakeHome)} emphasize />
        </div>
      </ResultPanel>
    </div>
  );
}

export function RideshareCalculator() {
  const [status, setStatus] = useState<FilingStatus>("single");
  const [appOneGross, setAppOneGross] = useState("28000");
  const [appOneFee, setAppOneFee] = useState("25");
  const [appOneTips, setAppOneTips] = useState("0");
  const [appTwoGross, setAppTwoGross] = useState("14000");
  const [appTwoFee, setAppTwoFee] = useState("20");
  const [appTwoTips, setAppTwoTips] = useState("0");
  const [h1, setH1] = useState("8000");
  const [h2, setH2] = useState("9000");
  const [deadhead, setDeadhead] = useState("0");
  const [fuel, setFuel] = useState("0");
  const [other, setOther] = useState("1200");
  const [hours, setHours] = useState("1400");
  const [stateCode, setStateCode] = useState("FLAT");
  const [stateRate, setStateRate] = useState("4");
  const result = useMemo(
    () =>
      rideshareNet({
        filingStatus: status,
        appOneGross: parseAmount(appOneGross),
        appOneFeeRate: parseAmount(appOneFee) / 100,
        appOneTips: parseAmount(appOneTips),
        appTwoGross: parseAmount(appTwoGross),
        appTwoFeeRate: parseAmount(appTwoFee) / 100,
        appTwoTips: parseAmount(appTwoTips),
        milesH1: parseAmount(h1),
        milesH2: parseAmount(h2),
        deadheadMiles: parseAmount(deadhead),
        fuelCost: parseAmount(fuel),
        otherExpenses: parseAmount(other),
        hours: parseAmount(hours),
        stateRate: parseAmount(stateRate) / 100,
        stateCode,
      }),
    [status, appOneGross, appOneFee, appOneTips, appTwoGross, appTwoFee, appTwoTips, h1, h2, deadhead, fuel, other, hours, stateRate, stateCode],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <div className="sm:col-span-2">
          <SelectField id="ride-status" label="Filing status" value={status} onChange={(value) => setStatus(value as FilingStatus)} options={statuses} />
        </div>
        <NumberField id="app-one-gross" label="App 1 fares before tips" prefix="$" value={appOneGross} onChange={setAppOneGross} hint="The platform fee applies to fares. Tips are entered separately." presets={[{ value: "20000", label: "$20k" }, { value: "28000", label: "$28k" }, { value: "42000", label: "$42k" }]} />
        <NumberField id="app-one-fee" label="App 1 platform service fee" suffix="%" value={appOneFee} onChange={setAppOneFee} />
        <NumberField id="app-one-tips" label="App 1 tips" prefix="$" value={appOneTips} onChange={setAppOneTips} />
        <NumberField id="app-two-gross" label="App 2 fares before tips" prefix="$" value={appTwoGross} onChange={setAppTwoGross} hint="Leave 0 if you drove for only one app." />
        <NumberField id="h1" label="Business miles, Jan–Jun" value={h1} onChange={setH1} hint="2026 rate: 72.5 cents." />
        <NumberField id="h2" label="Business miles, Jul–Dec" value={h2} onChange={setH2} hint="2026 rate: 76 cents." />
        <SelectField id="ride-state" label="State" value={stateCode} onChange={setStateCode} options={STATE_OPTIONS} />
        {stateCode === "FLAT" ? <NumberField id="ride-flat" label="Flat state tax rate" suffix="%" value={stateRate} onChange={setStateRate} /> : null}
        <MoreFields title="Second app fees, fuel, and hours">
          <NumberField id="app-two-fee" label="App 2 platform service fee" suffix="%" value={appTwoFee} onChange={setAppTwoFee} />
          <NumberField id="app-two-tips" label="App 2 tips" prefix="$" value={appTwoTips} onChange={setAppTwoTips} />
          <NumberField id="deadhead" label="Deadhead miles" value={deadhead} onChange={setDeadhead} hint="Miles without a passenger. Counted at the July–December rate unless you split them yourself." />
          <NumberField id="fuel" label="Fuel paid" prefix="$" value={fuel} onChange={setFuel} hint="Cash cost. The mileage amount is the economic vehicle cost." />
          <NumberField id="ride-other" label="Other business expenses" prefix="$" value={other} onChange={setOther} hint="Phone share, tolls, and parking." />
          <NumberField id="hours" label="Hours worked" value={hours} onChange={setHours} />
        </MoreFields>
      </form>
      <ResultPanel positive={result.afterTax > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Cash left after fuel, other costs, and estimated tax</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0F5132] md:text-4xl">
          <AnimatedCurrency value={result.afterTax} />
        </p>
        <BreakdownBar net={result.afterTax} taxes={result.totalTax + parseAmount(other) + result.fuelCost} fees={result.platformFees} />
        <div className="mt-4">
          <ResultRow label="Fares and tips, both apps" value={money(result.gross)} />
          <ResultRow label="Tips kept out of the platform fee" value={money(result.tips)} />
          <ResultRow label="App 1 platform fee" value={moneyExact(result.appOneFee)} />
          <ResultRow label="App 2 platform fee" value={moneyExact(result.appTwoFee)} />
          <ResultRow label="Net after platform fees" value={money(result.netAfterFees)} />
          <ResultRow label="Jan–Jun mileage deduction, 72.5¢" value={moneyExact(result.deductionH1)} />
          <ResultRow label="Jul–Dec mileage deduction, 76¢" value={moneyExact(result.deductionH2)} />
          <ResultRow label="Deadhead mileage deduction" value={moneyExact(result.deadheadDeduction)} />
          <ResultRow label="Fuel paid" value={moneyExact(result.fuelCost)} />
          <ResultRow label="Cash profit after fuel" value={money(result.cashProfit)} />
          <ResultRow label="Economic profit after mileage" value={money(result.economicProfit)} />
          <ResultRow label="Qualified tips deduction" value={moneyExact(result.tipsDeduction)} />
          <ResultRow label="Profit used for tax" value={money(result.taxProfit)} />
          <ResultRow label="Self-employment tax" value={moneyExact(result.seTax)} />
          <ResultRow label="Total estimated tax" value={moneyExact(result.totalTax)} />
          <ResultRow label="Cash per hour after tax" value={moneyExact(result.hourlyCash ?? 0)} />
          <ResultRow label="Economic net per hour after tax" value={moneyExact(result.hourlyAfterTax ?? 0)} emphasize />
        </div>
      </ResultPanel>
    </div>
  );
}

export function RateCalculator() {
  const [status, setStatus] = useState<FilingStatus>("single");
  const [goal, setGoal] = useState("80000");
  const [expenses, setExpenses] = useState("8000");
  const [health, setHealth] = useState("0");
  const [retirement, setRetirement] = useState("0");
  const [weeks, setWeeks] = useState("46");
  const [hours, setHours] = useState("40");
  const [billable, setBillable] = useState("60");
  const [stateCode, setStateCode] = useState("");
  const [sstb, setSstb] = useState("no");
  const result = useMemo(
    () =>
      solveFreelanceRate({
        filingStatus: status,
        takeHomeGoal: parseAmount(goal),
        annualExpenses: parseAmount(expenses),
        healthInsurance: parseAmount(health),
        retirementContribution: parseAmount(retirement),
        weeksWorked: parseAmount(weeks),
        hoursPerWeek: parseAmount(hours),
        billableShare: parseAmount(billable) / 100,
        stateCode,
        specifiedService: sstb === "yes",
      }),
    [status, goal, expenses, health, retirement, weeks, hours, billable, stateCode, sstb],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <SelectField id="rate-status" label="Filing status" value={status} onChange={(value) => setStatus(value as FilingStatus)} options={statuses} />
        <NumberField id="goal" label="Take-home goal" prefix="$" value={goal} onChange={setGoal} presets={[{ value: "80000", label: "$80k" }, { value: "120000", label: "$120k" }, { value: "160000", label: "$160k" }]} />
        <NumberField id="rate-exp" label="Annual business expenses" prefix="$" value={expenses} onChange={setExpenses} />
        <SelectField id="rate-state" label="State" value={stateCode} onChange={setStateCode} options={STATE_OPTIONS} />
        <NumberField id="weeks" label="Weeks worked" value={weeks} onChange={setWeeks} />
        <NumberField id="week-hours" label="Hours available per week" value={hours} onChange={setHours} presets={[{ value: "20", label: "20 hrs" }, { value: "40", label: "40 hrs" }]} />
        <NumberField id="billable" label="Share of hours that are billable" suffix="%" value={billable} onChange={setBillable} slider={{ min: 20, max: 90, step: 1 }} />
        <MoreFields title="Health insurance, retirement, and QBI">
          <NumberField id="rate-health" label="Health insurance you pay" prefix="$" value={health} onChange={setHealth} />
          <NumberField id="rate-retirement" label="Retirement contribution" prefix="$" value={retirement} onChange={setRetirement} />
          <SelectField id="rate-sstb" label="Specified service business" value={sstb} onChange={setSstb} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes" }]} />
        </MoreFields>
      </form>
      <ResultPanel>
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Hourly rate to charge</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0F5132] md:text-4xl">
          <AnimatedCurrency value={result.hourly ?? 0} digits={2} />
        </p>
        <BreakdownBar net={result.takeHome} taxes={result.totalTax} fees={parseAmount(expenses) + parseAmount(health) + parseAmount(retirement)} />
        <div className="mt-4">
          <ResultRow label="Gross revenue needed" value={money(result.grossNeeded)} />
          <ResultRow label="Take-home at that billing" value={money(result.takeHome)} />
          <ResultRow label="Tax set aside from the 2026 calculation" value={pct(result.setAsideRate)} />
          <ResultRow label="QBI deduction" value={money(result.qbiDeduction)} />
          <ResultRow label="Billable hours" value={num(result.billableHours, 0)} />
          <ResultRow label="Day rate, 8 billable hours" value={money(result.dayRate ?? 0)} />
          <ResultRow label="Target weekly billings" value={money(result.weekly ?? 0)} emphasize />
        </div>
      </ResultPanel>
    </div>
  );
}

export function ScorpCalculator() {
  const [status, setStatus] = useState<FilingStatus>("single");
  const [profit, setProfit] = useState("140000");
  const [salary, setSalary] = useState("70000");
  const [cost, setCost] = useState("2500");
  const [stateCode, setStateCode] = useState("");
  const [suta, setSuta] = useState("0");
  const [market, setMarket] = useState("0");
  const [ownerHours, setOwnerHours] = useState("40");
  const [sstb, setSstb] = useState("no");

  useQueryPrefill((params) => {
    const nextProfit = cleanQueryAmount(params.get("profit"));
    const nextSalary = cleanQueryAmount(params.get("salary"));
    if (nextProfit) setProfit(nextProfit);
    if (nextSalary) setSalary(nextSalary);
  });

  const result = useMemo(
    () =>
      sCorpSavings({
        filingStatus: status,
        netProfit: parseAmount(profit),
        reasonableSalary: parseAmount(salary),
        complianceCost: parseAmount(cost),
        stateCode,
        suta: parseAmount(suta),
        marketSalary: parseAmount(market),
        ownerHours: parseAmount(ownerHours),
        specifiedService: sstb === "yes",
      }),
    [status, profit, salary, cost, stateCode, suta, market, ownerHours, sstb],
  );

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <SelectField id="scorp-status" label="Filing status" value={status} onChange={(value) => setStatus(value as FilingStatus)} options={statuses} />
        <NumberField id="scorp-profit" label="Business profit before owner pay" prefix="$" value={profit} onChange={setProfit} presets={[{ value: "80000", label: "$80k" }, { value: "120000", label: "$120k" }, { value: "160000", label: "$160k" }]} />
        <NumberField id="scorp-salary" label="Reasonable W-2 salary" prefix="$" value={salary} onChange={setSalary} presets={[{ value: "60000", label: "$60k" }, { value: "70000", label: "$70k" }, { value: "90000", label: "$90k" }]} />
        <NumberField id="scorp-cost" label="Extra payroll and filing cost" prefix="$" value={cost} onChange={setCost} />
        <SelectField id="scorp-state" label="State" value={stateCode} onChange={setStateCode} options={STATE_OPTIONS} />
        <MoreFields title="Unemployment tax, market salary, and QBI">
          <NumberField id="scorp-suta" label="State unemployment tax" prefix="$" value={suta} onChange={setSuta} hint="Optional. Federal unemployment tax on the owner is included as $42 when a salary is paid." />
          <NumberField id="scorp-market" label="Market salary for this work, full time" prefix="$" value={market} onChange={setMarket} hint="Enter a salary you can support, such as a published wage for the role. The page scales it to the hours below." />
          <NumberField id="scorp-hours" label="Owner hours per week" value={ownerHours} onChange={setOwnerHours} />
          <SelectField id="scorp-sstb" label="Specified service business" value={sstb} onChange={setSstb} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes" }]} />
        </MoreFields>
      </form>
      <ResultPanel positive={result.estimatedSavings > 0} badge="Net Advantage">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">After-tax cash, S corp minus sole proprietor</p>
        <p data-result-hero="" className="font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0F5132] md:text-4xl">
          <AnimatedCurrency value={result.estimatedSavings} />
        </p>
        <BreakdownBar net={result.scorpCash} taxes={result.payrollTax + result.scorpIncomeTax} fees={parseAmount(cost)} netLabel="Cash kept" taxLabel="Payroll and income tax" feeLabel="Filing cost" />
        <div className="mt-4">
          <ResultRow label="Sole proprietor cash after tax" value={moneyExact(result.soleCash)} />
          <ResultRow label="Sole proprietor SE tax" value={moneyExact(result.solePropSeTax)} />
          <ResultRow label="Sole proprietor QBI deduction" value={moneyExact(result.solePropQbi)} />
          <ResultRow label="S corp employee FICA" value={moneyExact(result.employeeFica)} />
          <ResultRow label="S corp employer FICA" value={moneyExact(result.employerFica)} />
          <ResultRow label="Federal unemployment tax" value={moneyExact(result.futa)} />
          <ResultRow label="K-1 profit after salary, employer tax, and costs" value={money(result.distribution)} />
          <ResultRow label="QBI on the K-1 only" value={moneyExact(result.scorpQbi)} />
          <ResultRow label="S corp cash after tax" value={moneyExact(result.scorpCash)} emphasize />
          <ResultRow label="Payroll-tax difference only" value={moneyExact(result.payrollTaxDifference)} />
          {result.suggestedSalary !== null ? <ResultRow label="Market salary scaled to hours" value={moneyExact(result.suggestedSalary)} /> : null}
        </div>
      </ResultPanel>
    </div>
  );
}

export function EtsyCalculator() {
  const [price, setPrice] = useState("40");
  const [ship, setShip] = useState("6");
  const [tax, setTax] = useState("3");
  const [cogs, setCogs] = useState("12");
  const [shipCost, setShipCost] = useState("5.50");
  const [ads, setAds] = useState("0");
  const [etsyAds, setEtsyAds] = useState("0");
  const [extra, setExtra] = useState("0");
  const [conversion, setConversion] = useState("no");
  const [listing, setListing] = useState("yes");
  const [shopId, setShopId] = useState("us");
  const [flatFee, setFlatFee] = useState("0.25");
  const shop = etsyShop(shopId);
  const result = calculateEtsy({
    itemPrice: parseAmount(price),
    shippingCharged: parseAmount(ship),
    salesTax: parseAmount(tax),
    cogs: parseAmount(cogs),
    shippingCost: parseAmount(shipCost),
    offsiteAdsRate: parseAmount(ads) / 100,
    includeListingFee: listing === "yes",
    extraUnits: parseAmount(extra),
    currencyConversion: conversion === "yes",
    etsyAds: parseAmount(etsyAds),
    shopId,
    processingFixed: parseAmount(flatFee),
  });

  return (
    <div data-calculator="" className="grid gap-6 lg:grid-cols-[3fr_2fr]">
      <form className="grid content-start gap-4 rounded-md border border-stone-300 bg-white p-4 sm:grid-cols-2 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <NumberField id="item" label="Item price" prefix="$" value={price} onChange={setPrice} presets={[{ value: "20", label: "$20" }, { value: "40", label: "$40" }, { value: "80", label: "$80" }]} />
        <NumberField id="ship" label="Shipping charged to buyer" prefix="$" value={ship} onChange={setShip} />
        <NumberField id="sales-tax" label="Sales tax collected" prefix="$" value={tax} onChange={setTax} hint="Payment processing applies to the total including sales tax. For a US seller, the 6.5% transaction fee does not." />
        <NumberField id="cogs" label="Cost of goods" prefix="$" value={cogs} onChange={setCogs} />
        <NumberField id="ship-cost" label="Actual shipping cost" prefix="$" value={shipCost} onChange={setShipCost} />
        <SelectField
          id="shop"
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
          id="flat-fee"
          label="Flat processing fee in the order currency"
          prefix="$"
          value={flatFee}
          onChange={setFlatFee}
          hint={shop.fixedCurrency === "USD" ? `Etsy publishes ${shop.processingRate * 100}% plus $${shop.processingFixed.toFixed(2)} for this shop.` : `Etsy publishes ${shop.processingRate * 100}% plus ${shop.processingFixed} ${shop.fixedCurrency}. Enter that flat fee after converting it into the currency of this order.`}
        />
        <SelectField id="conversion" label="Currency conversion, 2.5%" value={conversion} onChange={setConversion} options={[{ value: "no", label: "No" }, { value: "yes", label: "Yes, listing currency differs from the payment account" }]} />
        <MoreFields title="Ads, extra units, and fee options">
          <NumberField id="ads" label="Offsite Ads fee, if this sale was attributed" suffix="%" value={ads} onChange={setAds} hint="Use 15% or 12% only when the order came from an Offsite Ad. The fee stops at $100." slider={{ min: 0, max: 15, step: 1 }} />
          <NumberField id="etsy-ads" label="Etsy Ads cost on this order" prefix="$" value={etsyAds} onChange={setEtsyAds} />
          <NumberField id="extra-units" label="Extra units on this order" value={extra} onChange={setExtra} hint="Each extra unit adds a $0.20 listing fee when the listing renews." />
          <SelectField
            id="listing"
            label="Include the $0.20 listing fee"
            value={listing}
            onChange={setListing}
            options={[
              { value: "yes", label: "Yes" },
              { value: "no", label: "No" },
            ]}
          />
        </MoreFields>
      </form>
      <ResultPanel positive={result.profit > 0} badge="Profitable">
        <p data-result-kicker="" className="font-sans text-sm font-semibold leading-[1.4] text-muted-foreground">Profit on this order</p>
        <p data-result-hero="" className={`font-mono text-3xl font-semibold leading-none tracking-[-0.03em] tabular-nums md:text-4xl ${result.profit < 0 ? "text-destructive" : "text-[#0F5132]"}`}>
          <AnimatedCurrency value={result.profit} digits={2} />
        </p>
        <BreakdownBar net={result.profit} taxes={parseAmount(cogs) + parseAmount(shipCost)} fees={result.totalFees} taxLabel="Goods and shipping" feeLabel="Etsy fees" />
        <div className="mt-4">
          <ResultRow label="Listing fee" value={moneyExact(result.listingFee)} />
          <ResultRow label="Transaction fee, 6.5%" value={moneyExact(result.transactionFee)} />
          <ResultRow label="Payment processing" value={moneyExact(result.processingFee)} />
          <ResultRow label="Regulatory operating fee" value={moneyExact(result.regulatoryFee)} />
          <ResultRow label="Offsite Ads, capped at $100" value={moneyExact(result.offsiteAdsFee)} />
          <ResultRow label="Currency conversion" value={moneyExact(result.conversionFee)} />
          <ResultRow label="Etsy Ads" value={moneyExact(result.etsyAds)} />
          <ResultRow label="Total Etsy fees" value={moneyExact(result.totalFees)} />
          <ResultRow label="Margin on item plus shipping charged" value={pct(result.margin ?? 0)} emphasize />
        </div>
      </ResultPanel>
    </div>
  );
}
