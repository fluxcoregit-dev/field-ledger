import { estimateFederalTax, ficaOnWages, roundCents, type FilingStatus } from "@/lib/tax-2026";
import { mileageDeduction } from "@/lib/calculators/mileage";

export function compareOffers(input: {
  filingStatus: FilingStatus;
  w2Salary: number;
  w2Benefits: number;
  w2Withholding?: number;
  contractorPay: number;
  contractorExpenses: number;
  stateRate: number;
}) {
  const w2Tax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: 0,
    w2Wages: input.w2Salary,
    stateRate: input.stateRate,
    applyQbi: false,
  });
  const fica = ficaOnWages(input.w2Salary, input.filingStatus);
  const w2TakeHome = roundCents(
    input.w2Salary - fica.employee - w2Tax.incomeTax - w2Tax.stateTax + input.w2Benefits,
  );

  const profit = Math.max(0, input.contractorPay - input.contractorExpenses);
  const contractorTax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: profit,
    stateRate: input.stateRate,
    applyQbi: true,
    materiallyParticipates: true,
  });
  const contractorTakeHome = roundCents(profit - contractorTax.totalTax);
  return {
    w2Fica: fica.employee,
    w2IncomeTax: w2Tax.incomeTax,
    w2StateTax: w2Tax.stateTax,
    w2TakeHome,
    contractorProfit: profit,
    contractorSeTax: contractorTax.se.seTax + contractorTax.se.additionalMedicare,
    contractorIncomeTax: contractorTax.incomeTax,
    contractorStateTax: contractorTax.stateTax,
    contractorTakeHome,
    gap: roundCents(contractorTakeHome - w2TakeHome),
  };
}

export function rideshareNet(input: {
  filingStatus: FilingStatus;
  payouts: number;
  milesH1: number;
  milesH2: number;
  cashVehicleCosts: number;
  otherExpenses: number;
  hours: number;
  useStandardMileage: boolean;
  stateRate: number;
}) {
  const deduction = input.useStandardMileage
    ? mileageDeduction(input.milesH1, input.milesH2)
    : Math.max(0, input.cashVehicleCosts);
  const cashCosts = input.useStandardMileage
    ? Math.max(0, input.cashVehicleCosts)
    : Math.max(0, input.cashVehicleCosts);
  const taxProfit = Math.max(0, input.payouts - deduction - input.otherExpenses);
  const cashProfit = roundCents(input.payouts - cashCosts - input.otherExpenses);
  const tax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: taxProfit,
    stateRate: input.stateRate,
    applyQbi: true,
    materiallyParticipates: true,
  });
  const afterTaxCash = roundCents(cashProfit - tax.totalTax);
  return {
    mileageDeduction: roundCents(deduction),
    taxProfit: roundCents(taxProfit),
    cashProfit,
    seTax: roundCents(tax.se.seTax + tax.se.additionalMedicare),
    totalTax: tax.totalTax,
    quarterly: tax.quarterly,
    afterTaxCash,
    hourlyCash: input.hours > 0 ? cashProfit / input.hours : null,
    hourlyAfterTax: input.hours > 0 ? afterTaxCash / input.hours : null,
  };
}

export function freelanceRate(input: {
  takeHomeGoal: number;
  annualExpenses: number;
  taxRate: number;
  weeksWorked: number;
  hoursPerWeek: number;
  billableShare: number;
}) {
  const taxRate = Math.min(0.6, Math.max(0, input.taxRate));
  const grossNeeded = roundCents((input.takeHomeGoal + input.annualExpenses) / (1 - taxRate || 1));
  const billableHours = input.weeksWorked * input.hoursPerWeek * input.billableShare;
  const hourly = billableHours > 0 ? grossNeeded / billableHours : null;
  return {
    grossNeeded,
    billableHours,
    hourly,
    dayRate: hourly ? hourly * 8 : null,
    weekly: hourly ? hourly * input.hoursPerWeek * input.billableShare : null,
  };
}

export function sCorpSavings(input: {
  filingStatus: FilingStatus;
  netProfit: number;
  reasonableSalary: number;
  complianceCost: number;
}) {
  const profit = Math.max(0, input.netProfit);
  const salary = Math.min(profit, Math.max(0, input.reasonableSalary));
  const sole = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: profit,
    applyQbi: false,
  });
  const fica = ficaOnWages(salary, input.filingStatus);
  const payrollTax = roundCents(fica.employee + fica.employer);
  const distribution = Math.max(0, roundCents(profit - salary - fica.employer - input.complianceCost));
  const savings = roundCents(sole.se.seTax + sole.se.additionalMedicare - payrollTax - input.complianceCost);
  return {
    solePropSeTax: roundCents(sole.se.seTax + sole.se.additionalMedicare),
    salary,
    employeeFica: fica.employee,
    employerFica: fica.employer,
    payrollTax,
    distribution,
    complianceCost: input.complianceCost,
    estimatedSavings: savings,
  };
}
