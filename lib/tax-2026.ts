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
  applyQbi?: boolean;
  materiallyParticipates?: boolean;
};

export type FederalEstimate = {
  se: SeTaxResult;
  agi: number;
  standardDeduction: number;
  qbiDeduction: number;
  qbiLimited: boolean;
  taxableIncome: number;
  incomeTax: number;
  stateTax: number;
  totalTax: number;
  alreadyPaid: number;
  remaining: number;
  quarterly: number;
  effectiveRateOnProfit: number;
};

export function estimateFederalTax(input: FederalEstimateInput): FederalEstimate {
  const w2 = Math.max(0, input.w2Wages ?? 0);
  const other = Math.max(0, input.otherIncome ?? 0);
  const netProfit = Math.max(0, input.netProfit);
  const se = selfEmploymentTax({
    netProfit,
    w2SocialSecurityWages: w2,
    w2MedicareWages: w2,
    filingStatus: input.filingStatus,
  });
  const agi = roundCents(w2 + netProfit + other - se.deductibleHalf);
  const standardDeduction = STANDARD_DEDUCTION[input.filingStatus];
  const taxableBeforeQbi = Math.max(0, agi - standardDeduction);

  let qbiDeduction = 0;
  let qbiLimited = false;
  if (input.applyQbi && netProfit > 0) {
    const qbi = Math.max(0, netProfit - se.deductibleHalf);
    if (taxableBeforeQbi > QBI_THRESHOLD[input.filingStatus]) {
      qbiLimited = true;
    } else if (qbi >= 1_000) {
      const raw = roundCents(qbi * 0.2);
      const capped = Math.min(raw, roundCents(taxableBeforeQbi * 0.2));
      qbiDeduction =
        input.materiallyParticipates !== false && capped < 400
          ? Math.min(400, taxableBeforeQbi)
          : capped;
    }
  }

  const taxableIncome = Math.max(0, roundCents(taxableBeforeQbi - qbiDeduction));
  const income = incomeTax(taxableIncome, input.filingStatus);
  const stateTax = roundCents(Math.max(0, input.stateRate ?? 0) * Math.max(0, agi - standardDeduction));
  const totalTax = roundCents(income + se.seTax + se.additionalMedicare + stateTax);
  const alreadyPaid = roundCents(
    Math.max(0, input.federalWithholding ?? 0) + Math.max(0, input.estimatedPaymentsMade ?? 0),
  );
  const remaining = Math.max(0, roundCents(totalTax - alreadyPaid));
  return {
    se,
    agi,
    standardDeduction,
    qbiDeduction,
    qbiLimited,
    taxableIncome,
    incomeTax: income,
    stateTax,
    totalTax,
    alreadyPaid,
    remaining,
    quarterly: roundCents(remaining / 4),
    effectiveRateOnProfit: netProfit > 0 ? totalTax / (netProfit + w2 + other) : 0,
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
