import { estimateFederalTax, ficaOnWages, roundCents, type FilingStatus } from "@/lib/tax-2026";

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

function feeRate(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(0.6, Math.max(0, value));
}

export function rideshareNet(input: {
  filingStatus: FilingStatus;
  appOneGross: number;
  appOneFeeRate: number;
  appTwoGross: number;
  appTwoFeeRate: number;
  milesH1: number;
  milesH2: number;
  otherExpenses: number;
  hours: number;
  stateRate: number;
}) {
  const appOneGross = Math.max(0, input.appOneGross);
  const appTwoGross = Math.max(0, input.appTwoGross);
  const appOneFee = roundCents(appOneGross * feeRate(input.appOneFeeRate));
  const appTwoFee = roundCents(appTwoGross * feeRate(input.appTwoFeeRate));
  const gross = roundCents(appOneGross + appTwoGross);
  const platformFees = roundCents(appOneFee + appTwoFee);
  const netAfterFees = roundCents(gross - platformFees);
  const milesH1 = Math.max(0, input.milesH1);
  const milesH2 = Math.max(0, input.milesH2);
  const deductionH1 = roundCents(milesH1 * 0.725);
  const deductionH2 = roundCents(milesH2 * 0.76);
  const mileageDeductionTotal = roundCents(deductionH1 + deductionH2);
  const julyIncrease = roundCents(milesH2 * 0.035);
  const otherExpenses = Math.max(0, input.otherExpenses);
  const taxProfit = Math.max(0, roundCents(netAfterFees - mileageDeductionTotal - otherExpenses));
  const cashProfit = roundCents(netAfterFees - otherExpenses);
  const tax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: taxProfit,
    stateRate: input.stateRate,
    applyQbi: true,
    materiallyParticipates: true,
  });
  const afterTax = roundCents(cashProfit - tax.totalTax);
  const miles = milesH1 + milesH2;
  return {
    gross,
    appOneFee,
    appTwoFee,
    platformFees,
    netAfterFees,
    deductionH1,
    deductionH2,
    mileageDeduction: mileageDeductionTotal,
    julyIncrease,
    taxProfit,
    cashProfit,
    seTax: roundCents(tax.se.seTax + tax.se.additionalMedicare),
    totalTax: tax.totalTax,
    quarterly: tax.quarterly,
    afterTax,
    netPerMile: miles > 0 ? netAfterFees / miles : null,
    hourlyAfterTax: input.hours > 0 ? afterTax / input.hours : null,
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
