import { estimateFederalTax, ficaOnWages, roundCents, type FilingStatus } from "@/lib/tax-2026";

export function compareOffers(input: {
  filingStatus: FilingStatus;
  w2Salary: number;
  w2Benefits: number;
  healthBenefit?: number;
  retirementMatch?: number;
  unpaidWeeks?: number;
  w2Withholding?: number;
  contractorPay: number;
  contractorExpenses: number;
  contractorHealth?: number;
  stateRate: number;
  stateCode?: string;
  specifiedService?: boolean;
  hoursPerWeek?: number;
}) {
  const healthBenefit = Math.max(0, input.healthBenefit ?? 0);
  const retirementMatch = Math.max(0, input.retirementMatch ?? 0);
  const otherBenefits = Math.max(0, input.w2Benefits);
  const benefitValue = roundCents(healthBenefit + retirementMatch + otherBenefits);
  const w2Tax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: 0,
    w2Wages: input.w2Salary,
    stateRate: input.stateRate,
    stateCode: input.stateCode,
    applyQbi: false,
  });
  const fica = ficaOnWages(input.w2Salary, input.filingStatus);
  const w2Cash = roundCents(input.w2Salary - fica.employee - w2Tax.incomeTax - w2Tax.stateTax);
  const w2TakeHome = roundCents(w2Cash + benefitValue);

  const unpaidWeeks = Math.min(51, Math.max(0, input.unpaidWeeks ?? 0));
  const workedShare = (52 - unpaidWeeks) / 52;
  const contractorPay = roundCents(Math.max(0, input.contractorPay) * workedShare);
  const profit = Math.max(0, contractorPay - input.contractorExpenses);
  const health = Math.max(0, input.contractorHealth ?? 0);
  const contractorTax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: profit,
    stateRate: input.stateRate,
    stateCode: input.stateCode,
    applyQbi: true,
    materiallyParticipates: true,
    specifiedService: input.specifiedService,
    healthInsurance: health,
  });
  const contractorCash = roundCents(profit - health - contractorTax.totalTax);
  const hours = Math.max(0, input.hoursPerWeek ?? 40) * (52 - unpaidWeeks);
  const breakEvenPay = breakEvenContractPay({
    filingStatus: input.filingStatus,
    targetPackage: w2TakeHome,
    expenses: input.contractorExpenses,
    health,
    stateRate: input.stateRate,
    stateCode: input.stateCode,
    specifiedService: input.specifiedService,
    workedShare,
  });
  return {
    w2Fica: fica.employee,
    w2IncomeTax: w2Tax.incomeTax,
    w2StateTax: w2Tax.stateTax,
    w2Cash,
    benefitValue,
    w2TakeHome,
    contractorPay,
    contractorProfit: profit,
    contractorHealth: health,
    contractorSeTax: contractorTax.se.seTax + contractorTax.se.additionalMedicare,
    contractorIncomeTax: contractorTax.incomeTax,
    contractorStateTax: contractorTax.stateTax,
    contractorQbi: contractorTax.qbiDeduction,
    contractorTakeHome: contractorCash,
    gap: roundCents(contractorCash - w2TakeHome),
    breakEvenAnnual: breakEvenPay,
    breakEvenHourly: hours > 0 ? breakEvenPay / hours : null,
  };
}

function breakEvenContractPay(input: {
  filingStatus: FilingStatus;
  targetPackage: number;
  expenses: number;
  health: number;
  stateRate: number;
  stateCode?: string;
  specifiedService?: boolean;
  workedShare: number;
}): number {
  let low = 0;
  let high = Math.max(50_000, input.targetPackage * 3);
  for (let step = 0; step < 40; step += 1) {
    const mid = (low + high) / 2;
    const paid = mid * input.workedShare;
    const profit = Math.max(0, paid - input.expenses);
    const tax = estimateFederalTax({
      filingStatus: input.filingStatus,
      netProfit: profit,
      stateRate: input.stateRate,
      stateCode: input.stateCode,
      applyQbi: true,
      materiallyParticipates: true,
      specifiedService: input.specifiedService,
      healthInsurance: input.health,
    });
    const cash = profit - input.health - tax.totalTax;
    if (cash < input.targetPackage) low = mid;
    else high = mid;
  }
  return roundCents(high);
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
  appOneTips?: number;
  appTwoTips?: number;
  milesH1: number;
  milesH2: number;
  deadheadMiles?: number;
  fuelCost?: number;
  otherExpenses: number;
  hours: number;
  stateRate: number;
  stateCode?: string;
}) {
  const appOneTips = Math.max(0, input.appOneTips ?? 0);
  const appTwoTips = Math.max(0, input.appTwoTips ?? 0);
  const appOneFares = Math.max(0, input.appOneGross);
  const appTwoFares = Math.max(0, input.appTwoGross);
  const appOneFee = roundCents(appOneFares * feeRate(input.appOneFeeRate));
  const appTwoFee = roundCents(appTwoFares * feeRate(input.appTwoFeeRate));
  const tips = roundCents(appOneTips + appTwoTips);
  const gross = roundCents(appOneFares + appTwoFares + tips);
  const platformFees = roundCents(appOneFee + appTwoFee);
  const netAfterFees = roundCents(gross - platformFees);
  const milesH1 = Math.max(0, input.milesH1);
  const milesH2 = Math.max(0, input.milesH2);
  const deadhead = Math.max(0, input.deadheadMiles ?? 0);
  const deductionH1 = roundCents(milesH1 * 0.725);
  const deductionH2 = roundCents(milesH2 * 0.76);
  const deadheadDeduction = roundCents(deadhead * 0.76);
  const mileageDeductionTotal = roundCents(milesH1 * 0.725 + milesH2 * 0.76 + deadhead * 0.76);
  const julyIncrease = roundCents(milesH2 * 0.035);
  const otherExpenses = Math.max(0, input.otherExpenses);
  const fuelCost = Math.max(0, input.fuelCost ?? 0);
  const taxProfit = Math.max(0, roundCents(netAfterFees - mileageDeductionTotal - otherExpenses));
  const cashProfit = roundCents(netAfterFees - fuelCost - otherExpenses);
  const economicProfit = roundCents(netAfterFees - mileageDeductionTotal - otherExpenses);
  const tax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: taxProfit,
    stateRate: input.stateRate,
    stateCode: input.stateCode,
    applyQbi: true,
    materiallyParticipates: true,
    qualifiedTips: tips,
  });
  const afterTax = roundCents(cashProfit - tax.totalTax);
  const economicAfterTax = roundCents(economicProfit - tax.totalTax);
  const miles = milesH1 + milesH2 + deadhead;
  return {
    gross,
    tips,
    appOneFee,
    appTwoFee,
    platformFees,
    netAfterFees,
    deductionH1,
    deductionH2,
    deadheadDeduction,
    mileageDeduction: mileageDeductionTotal,
    julyIncrease,
    fuelCost: roundCents(fuelCost),
    taxProfit,
    cashProfit,
    economicProfit,
    tipsDeduction: tax.tipsDeduction,
    seTax: roundCents(tax.se.seTax + tax.se.additionalMedicare),
    totalTax: tax.totalTax,
    quarterly: tax.quarterly,
    afterTax,
    economicAfterTax,
    netPerMile: miles > 0 ? netAfterFees / miles : null,
    hourlyCash: input.hours > 0 ? afterTax / input.hours : null,
    hourlyAfterTax: input.hours > 0 ? economicAfterTax / input.hours : null,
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

export function solveFreelanceRate(input: {
  filingStatus: FilingStatus;
  takeHomeGoal: number;
  annualExpenses: number;
  healthInsurance: number;
  retirementContribution: number;
  weeksWorked: number;
  hoursPerWeek: number;
  billableShare: number;
  stateCode?: string;
  stateRate?: number;
  specifiedService?: boolean;
}) {
  const expenses = Math.max(0, input.annualExpenses);
  const health = Math.max(0, input.healthInsurance);
  const retirement = Math.max(0, input.retirementContribution);
  const goal = Math.max(0, input.takeHomeGoal);
  const billableHours = input.weeksWorked * input.hoursPerWeek * input.billableShare;

  const takeHomeAt = (gross: number) => {
    const profit = Math.max(0, gross - expenses);
    const tax = estimateFederalTax({
      filingStatus: input.filingStatus,
      netProfit: profit,
      stateCode: input.stateCode,
      stateRate: input.stateRate,
      applyQbi: true,
      materiallyParticipates: true,
      specifiedService: input.specifiedService,
      healthInsurance: health,
      retirementContribution: retirement,
    });
    return {
      tax,
      takeHome: roundCents(profit - health - retirement - tax.totalTax),
    };
  };

  let low = 0;
  let high = Math.max(10_000, (goal + expenses + health + retirement) * 2);
  for (let step = 0; step < 42; step += 1) {
    const mid = (low + high) / 2;
    if (takeHomeAt(mid).takeHome < goal) low = mid;
    else high = mid;
  }
  const grossNeeded = roundCents(high);
  const solved = takeHomeAt(grossNeeded);
  const hourly = billableHours > 0 ? grossNeeded / billableHours : null;
  return {
    grossNeeded,
    billableHours,
    hourly,
    dayRate: hourly ? hourly * 8 : null,
    weekly: hourly ? hourly * input.hoursPerWeek * input.billableShare : null,
    takeHome: solved.takeHome,
    totalTax: solved.tax.totalTax,
    setAsideRate: grossNeeded > 0 ? solved.tax.totalTax / grossNeeded : 0,
    qbiDeduction: solved.tax.qbiDeduction,
  };
}

export function sCorpSavings(input: {
  filingStatus: FilingStatus;
  netProfit: number;
  reasonableSalary: number;
  complianceCost: number;
  stateCode?: string;
  stateRate?: number;
  suta?: number;
  marketSalary?: number;
  ownerHours?: number;
  specifiedService?: boolean;
}) {
  const profit = Math.max(0, input.netProfit);
  const salary = Math.min(profit, Math.max(0, input.reasonableSalary));
  const sole = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: profit,
    stateCode: input.stateCode,
    stateRate: input.stateRate,
    applyQbi: true,
    materiallyParticipates: true,
    specifiedService: input.specifiedService,
  });
  const fica = ficaOnWages(salary, input.filingStatus);
  const futa = salary > 0 ? 42 : 0;
  const suta = Math.max(0, input.suta ?? 0);
  const payrollTax = roundCents(fica.employee + fica.employer + futa + suta);
  const compliance = Math.max(0, input.complianceCost);
  const distribution = Math.max(0, roundCents(profit - salary - fica.employer - futa - suta - compliance));
  const scorpTax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: distribution,
    w2Wages: salary,
    stateCode: input.stateCode,
    stateRate: input.stateRate,
    applyQbi: true,
    applySelfEmployment: false,
    materiallyParticipates: true,
    specifiedService: input.specifiedService,
    qbiWages: salary,
  });
  const soleCash = roundCents(profit - sole.totalTax);
  const scorpCash = roundCents(salary - fica.employee + distribution - scorpTax.incomeTax - scorpTax.stateTax);
  const hours = Math.min(60, Math.max(0, input.ownerHours ?? 40));
  const market = Math.max(0, input.marketSalary ?? 0);
  const suggestedSalary = market > 0 ? roundCents(market * (hours / 40)) : null;
  return {
    solePropSeTax: roundCents(sole.se.seTax + sole.se.additionalMedicare),
    solePropTax: sole.totalTax,
    solePropQbi: sole.qbiDeduction,
    soleCash,
    salary,
    employeeFica: fica.employee,
    employerFica: fica.employer,
    futa,
    suta,
    payrollTax,
    distribution,
    complianceCost: compliance,
    scorpIncomeTax: scorpTax.incomeTax,
    scorpStateTax: scorpTax.stateTax,
    scorpQbi: scorpTax.qbiDeduction,
    scorpCash,
    estimatedSavings: roundCents(scorpCash - soleCash),
    payrollTaxDifference: roundCents(sole.se.seTax + sole.se.additionalMedicare - payrollTax - compliance),
    suggestedSalary,
  };
}
