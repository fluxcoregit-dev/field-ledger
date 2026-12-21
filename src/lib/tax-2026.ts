import { stateIncomeTax } from "@/lib/state-tax-2026";

export type FilingStatus = "single" | "mfj" | "hoh" | "mfs";

export const TAX_YEAR = 2026;

export const SS_WAGE_BASE = 184_500;
export const SE_NET_FACTOR = 0.9235;
export const SS_RATE = 0.124;
export const MEDICARE_RATE = 0.029;
export const ADDITIONAL_MEDICARE_RATE = 0.009;
export const SE_FLOOR = 400;

export const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 16_100,
  mfs: 16_100,
  mfj: 32_200,
  hoh: 24_150,
};

export const ADDITIONAL_MEDICARE_THRESHOLD: Record<FilingStatus, number> = {
  single: 200_000,
  hoh: 200_000,
  mfj: 250_000,
  mfs: 125_000,
};

export const QBI_THRESHOLD: Record<FilingStatus, number> = {
  single: 201_750,
  hoh: 201_750,
  mfj: 403_500,
  mfs: 201_775,
};

export const QBI_PHASE_IN: Record<FilingStatus, number> = {
  single: 75_000,
  hoh: 75_000,
  mfj: 150_000,
  mfs: 75_000,
};

export const TIPS_DEDUCTION_CAP = 25_000;
export const ESTIMATED_TAX_DATES = ["2026-04-15", "2026-06-15", "2026-09-15", "2027-01-15"] as const;

type Bracket = { upTo: number; rate: number; base: number; floor: number };

const BRACKETS: Record<FilingStatus, Bracket[]> = {
  mfj: [
    { upTo: 24_800, rate: 0.1, base: 0, floor: 0 },
    { upTo: 100_800, rate: 0.12, base: 2_480, floor: 24_800 },
    { upTo: 211_400, rate: 0.22, base: 11_600, floor: 100_800 },
    { upTo: 403_550, rate: 0.24, base: 35_932, floor: 211_400 },
    { upTo: 512_450, rate: 0.32, base: 82_048, floor: 403_550 },
    { upTo: 768_700, rate: 0.35, base: 116_896, floor: 512_450 },
    { upTo: Infinity, rate: 0.37, base: 206_583.5, floor: 768_700 },
  ],
  hoh: [
    { upTo: 17_700, rate: 0.1, base: 0, floor: 0 },
    { upTo: 67_450, rate: 0.12, base: 1_770, floor: 17_700 },
    { upTo: 105_700, rate: 0.22, base: 7_740, floor: 67_450 },
    { upTo: 201_750, rate: 0.24, base: 16_155, floor: 105_700 },
    { upTo: 256_200, rate: 0.32, base: 39_207, floor: 201_750 },
    { upTo: 640_600, rate: 0.35, base: 56_631, floor: 256_200 },
    { upTo: Infinity, rate: 0.37, base: 191_171, floor: 640_600 },
  ],
  single: [
    { upTo: 12_400, rate: 0.1, base: 0, floor: 0 },
    { upTo: 50_400, rate: 0.12, base: 1_240, floor: 12_400 },
    { upTo: 105_700, rate: 0.22, base: 5_800, floor: 50_400 },
    { upTo: 201_775, rate: 0.24, base: 17_966, floor: 105_700 },
    { upTo: 256_225, rate: 0.32, base: 41_024, floor: 201_775 },
    { upTo: 640_600, rate: 0.35, base: 58_448, floor: 256_225 },
    { upTo: Infinity, rate: 0.37, base: 192_979.25, floor: 640_600 },
  ],
  mfs: [
    { upTo: 12_400, rate: 0.1, base: 0, floor: 0 },
    { upTo: 50_400, rate: 0.12, base: 1_240, floor: 12_400 },
    { upTo: 105_700, rate: 0.22, base: 5_800, floor: 50_400 },
    { upTo: 201_775, rate: 0.24, base: 17_966, floor: 105_700 },
    { upTo: 256_225, rate: 0.32, base: 41_024, floor: 201_775 },
    { upTo: 384_350, rate: 0.35, base: 58_448, floor: 256_225 },
    { upTo: Infinity, rate: 0.37, base: 103_291.75, floor: 384_350 },
  ],
};

export function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function incomeTax(taxableIncome: number, status: FilingStatus): number {
  const income = Math.max(0, taxableIncome);
  const bracket = BRACKETS[status].find((row) => income <= row.upTo) ?? BRACKETS[status].at(-1)!;
  return roundCents(bracket.base + (income - bracket.floor) * bracket.rate);
}

export type SeTaxInput = {
  netProfit: number;
  w2SocialSecurityWages?: number;
  w2MedicareWages?: number;
  filingStatus: FilingStatus;
};

export type SeTaxResult = {
  netEarnings: number;
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  seTax: number;
  deductibleHalf: number;
  seTaxApplies: boolean;
};

export function selfEmploymentTax(input: SeTaxInput): SeTaxResult {
  const netProfit = Math.max(0, input.netProfit);
  const netEarnings = roundCents(netProfit * SE_NET_FACTOR);
  if (netEarnings < SE_FLOOR) {
    return {
      netEarnings,
      socialSecurity: 0,
      medicare: 0,
      additionalMedicare: 0,
      seTax: 0,
      deductibleHalf: 0,
      seTaxApplies: false,
    };
  }

  const w2Ss = Math.max(0, input.w2SocialSecurityWages ?? 0);
  const w2Medicare = Math.max(0, input.w2MedicareWages ?? w2Ss);
  const ssRoom = Math.max(0, SS_WAGE_BASE - w2Ss);
  const socialSecurity = roundCents(Math.min(netEarnings, ssRoom) * SS_RATE);
  const medicare = roundCents(netEarnings * MEDICARE_RATE);
  const threshold = ADDITIONAL_MEDICARE_THRESHOLD[input.filingStatus];
  const seSubjectToAdditional = Math.max(0, netEarnings - Math.max(0, threshold - w2Medicare));
  const additionalMedicare = roundCents(seSubjectToAdditional * ADDITIONAL_MEDICARE_RATE);
  const seTax = roundCents(socialSecurity + medicare);
  return {
    netEarnings,
    socialSecurity,
    medicare,
    additionalMedicare,
    seTax,
    deductibleHalf: roundCents(seTax * 0.5),
    seTaxApplies: true,
  };
}

export type FederalEstimateInput = {
  filingStatus: FilingStatus;
  netProfit: number;
  w2Wages?: number;
  otherIncome?: number;
  federalWithholding?: number;
  estimatedPaymentsMade?: number;
  stateRate?: number;
  stateCode?: string;
  applyQbi?: boolean;
  applySelfEmployment?: boolean;
  materiallyParticipates?: boolean;
  specifiedService?: boolean;
  qbiWages?: number;
  ubia?: number;
  healthInsurance?: number;
  retirementContribution?: number;
  qualifiedTips?: number;
  priorYearTax?: number;
  priorYearAgi?: number;
  asOf?: string;
};

export type FederalEstimate = {
  se: SeTaxResult;
  agi: number;
  standardDeduction: number;
  qbiDeduction: number;
  qbiLimited: boolean;
  tipsDeduction: number;
  taxableIncome: number;
  incomeTax: number;
  stateTax: number;
  stateLabel: string;
  totalTax: number;
  alreadyPaid: number;
  remaining: number;
  quarterly: number;
  nextDueDate: string;
  installmentsLeft: number;
  safeHarborRequired: number;
  safeHarborPayment: number;
  effectiveRateOnProfit: number;
};

export function qualifiedTipsDeduction(input: {
  tips: number;
  magi: number;
  filingStatus: FilingStatus;
  businessLimit: number;
}): number {
  if (input.filingStatus === "mfs") return 0;
  const tips = Math.min(TIPS_DEDUCTION_CAP, Math.max(0, input.tips), Math.max(0, input.businessLimit));
  const threshold = input.filingStatus === "mfj" ? 300_000 : 150_000;
  if (input.magi <= threshold) return roundCents(tips);
  const steps = Math.ceil((input.magi - threshold) / 1_000);
  return roundCents(Math.max(0, tips - steps * 100));
}

export function qbiDeductionFor(input: {
  filingStatus: FilingStatus;
  qbi: number;
  taxableBeforeQbi: number;
  specifiedService: boolean;
  wages: number;
  ubia: number;
  materiallyParticipates: boolean;
}): { deduction: number; limited: boolean } {
  const qbi = Math.max(0, input.qbi);
  const taxable = Math.max(0, input.taxableBeforeQbi);
  if (qbi <= 0 || taxable <= 0) return { deduction: 0, limited: false };

  const threshold = QBI_THRESHOLD[input.filingStatus];
  const phase = QBI_PHASE_IN[input.filingStatus];
  const tentative = Math.min(qbi * 0.2, taxable * 0.2);
  const wageLimit = (wages: number, ubia: number) => Math.max(0.5 * wages, 0.25 * wages + 0.025 * ubia);

  let deduction = tentative;
  let limited = false;

  if (taxable > threshold) {
    limited = true;
    const excess = Math.min(phase, taxable - threshold);
    const applicable = excess / phase;
    if (input.specifiedService) {
      const kept = 1 - applicable;
      const reducedQbi = qbi * kept;
      const reducedTentative = Math.min(reducedQbi * 0.2, taxable * 0.2);
      const reducedLimit = wageLimit(input.wages * kept, input.ubia * kept);
      if (taxable >= threshold + phase) {
        deduction = 0;
      } else if (reducedTentative > reducedLimit) {
        deduction = reducedTentative - (reducedTentative - reducedLimit) * applicable;
      } else {
        deduction = reducedTentative;
      }
    } else if (taxable >= threshold + phase) {
      deduction = Math.min(tentative, wageLimit(input.wages, input.ubia));
    } else if (tentative > wageLimit(input.wages, input.ubia)) {
      deduction = tentative - (tentative - wageLimit(input.wages, input.ubia)) * applicable;
    }
  }

  if (input.materiallyParticipates && qbi >= 1_000 && deduction < 400) {
    deduction = Math.min(400, taxable);
  }

  return { deduction: roundCents(Math.max(0, Math.min(deduction, taxable * 0.2, taxable))), limited };
}

export function paymentSchedule(asOf: string, amountStillNeeded: number): {
  nextDueDate: string;
  installmentsLeft: number;
  nextPayment: number;
} {
  const remainingDates = ESTIMATED_TAX_DATES.filter((date) => date >= asOf);
  const installmentsLeft = Math.max(1, remainingDates.length);
  const nextDueDate = remainingDates[0] ?? ESTIMATED_TAX_DATES[ESTIMATED_TAX_DATES.length - 1];
  return {
    nextDueDate,
    installmentsLeft: remainingDates.length === 0 ? 0 : installmentsLeft,
    nextPayment: remainingDates.length === 0 ? 0 : roundCents(Math.max(0, amountStillNeeded) / installmentsLeft),
  };
}

export function estimateFederalTax(input: FederalEstimateInput): FederalEstimate {
  const w2 = Math.max(0, input.w2Wages ?? 0);
  const other = Math.max(0, input.otherIncome ?? 0);
  const netProfit = Math.max(0, input.netProfit);
  const se = input.applySelfEmployment === false
    ? {
        netEarnings: 0,
        socialSecurity: 0,
        medicare: 0,
        additionalMedicare: 0,
        seTax: 0,
        deductibleHalf: 0,
        seTaxApplies: false,
      }
    : selfEmploymentTax({
        netProfit,
        w2SocialSecurityWages: w2,
        w2MedicareWages: w2,
        filingStatus: input.filingStatus,
      });
  const health = Math.max(0, input.healthInsurance ?? 0);
  const retirement = Math.max(0, input.retirementContribution ?? 0);
  const agi = roundCents(Math.max(0, w2 + netProfit + other - se.deductibleHalf - health - retirement));
  const standardDeduction = STANDARD_DEDUCTION[input.filingStatus];
  const taxableBeforeQbi = Math.max(0, agi - standardDeduction);

  let qbiDeduction = 0;
  let qbiLimited = false;
  if (input.applyQbi && netProfit > 0) {
    const qbi = Math.max(0, netProfit - se.deductibleHalf - health - retirement);
    const qbiResult = qbiDeductionFor({
      filingStatus: input.filingStatus,
      qbi,
      taxableBeforeQbi,
      specifiedService: Boolean(input.specifiedService),
      wages: Math.max(0, input.qbiWages ?? 0),
      ubia: Math.max(0, input.ubia ?? 0),
      materiallyParticipates: input.materiallyParticipates !== false,
    });
    qbiDeduction = qbiResult.deduction;
    qbiLimited = qbiResult.limited;
  }

  const tipsDeduction = qualifiedTipsDeduction({
    tips: input.qualifiedTips ?? 0,
    magi: agi,
    filingStatus: input.filingStatus,
    businessLimit: Math.max(0, netProfit - se.deductibleHalf - health - retirement),
  });
  const taxableIncome = Math.max(0, roundCents(taxableBeforeQbi - qbiDeduction - tipsDeduction));
  const income = incomeTax(taxableIncome, input.filingStatus);
  const state = stateIncomeTax({
    stateCode: input.stateCode,
    filingStatus: input.filingStatus,
    agi,
    federalStandardDeduction: standardDeduction,
    flatRate: input.stateRate,
  });
  const stateTax = state.tax;
  const totalTax = roundCents(income + se.seTax + se.additionalMedicare + stateTax);
  const alreadyPaid = roundCents(
    Math.max(0, input.federalWithholding ?? 0) + Math.max(0, input.estimatedPaymentsMade ?? 0),
  );
  const remaining = Math.max(0, roundCents(totalTax - alreadyPaid));
  const federalTax = roundCents(income + se.seTax + se.additionalMedicare);
  const priorTax = Math.max(0, input.priorYearTax ?? 0);
  const priorAgi = Math.max(0, input.priorYearAgi ?? 0);
  const priorSafe = priorTax > 0 ? priorTax * (priorAgi > 150_000 ? 1.1 : 1) : Number.POSITIVE_INFINITY;
  const safeHarborRequired = roundCents(Math.min(federalTax * 0.9, priorSafe));
  const federalPaid = Math.max(0, input.federalWithholding ?? 0) + Math.max(0, input.estimatedPaymentsMade ?? 0);
  const safeHarborLeft = Math.max(0, roundCents(safeHarborRequired - federalPaid));
  const asOf = input.asOf ?? "2026-12-21";
  const schedule = paymentSchedule(asOf, safeHarborLeft);
  return {
    se,
    agi,
    standardDeduction,
    qbiDeduction,
    qbiLimited,
    tipsDeduction,
    taxableIncome,
    incomeTax: income,
    stateTax,
    stateLabel: state.label,
    totalTax,
    alreadyPaid,
    remaining,
    quarterly: schedule.nextPayment,
    nextDueDate: schedule.nextDueDate,
    installmentsLeft: schedule.installmentsLeft,
    safeHarborRequired,
    safeHarborPayment: schedule.nextPayment,
    effectiveRateOnProfit: netProfit + w2 + other > 0 ? totalTax / (netProfit + w2 + other) : 0,
  };
}

export function ficaOnWages(wages: number, filingStatus: FilingStatus): {
  socialSecurity: number;
  medicare: number;
  additionalMedicare: number;
  employee: number;
  employer: number;
} {
  const pay = Math.max(0, wages);
  const socialSecurity = roundCents(Math.min(pay, SS_WAGE_BASE) * (SS_RATE / 2));
  const medicare = roundCents(pay * (MEDICARE_RATE / 2));
  const additionalMedicare = roundCents(
    Math.max(0, pay - ADDITIONAL_MEDICARE_THRESHOLD[filingStatus]) * ADDITIONAL_MEDICARE_RATE,
  );
  const employee = roundCents(socialSecurity + medicare + additionalMedicare);
  const employer = roundCents(socialSecurity + medicare);
  return { socialSecurity, medicare, additionalMedicare, employee, employer };
}
