import { roundCents } from "@/lib/tax-2026";

export type AirbnbInput = {
  purchasePrice: number;
  downPaymentPct: number;
  closingCosts: number;
  furnishing: number;
  interestRate: number;
  loanYears: number;
  nightlyRate: number;
  occupancy: number;
  avgStayNights: number;
  cleaningFeeCharged: number;
  cleaningCost: number;
  hostFeeRate: number;
  managementRate: number;
  maintenanceRate: number;
  suppliesRate: number;
  propertyTax: number;
  insurance: number;
  utilitiesMonthly: number;
  hoaMonthly: number;
  otherAnnual: number;
  buildingBasis?: number;
  peakNightlyRate?: number;
  peakOccupancy?: number;
  peakNights?: number;
};

export type AirbnbResult = {
  bookedNights: number;
  stays: number;
  grossRevenue: number;
  operatingCosts: number;
  noi: number;
  monthlyMortgage: number;
  annualDebtService: number;
  cashFlow: number;
  cashInvested: number;
  cashOnCash: number | null;
  capRate: number | null;
  breakEvenOccupancy: number | null;
  loanAmount: number;
  depreciation: number;
  taxableIncome: number;
};

function monthlyPayment(principal: number, annualRate: number, years: number): number {
  if (principal <= 0 || years <= 0) return 0;
  const n = years * 12;
  const r = annualRate / 12;
  if (r === 0) return principal / n;
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

export function calculateAirbnb(input: AirbnbInput): AirbnbResult {
  const occupancy = Math.min(1, Math.max(0, input.occupancy));
  const stay = Math.max(1, input.avgStayNights);
  const peakNights = Math.min(365, Math.max(0, input.peakNights ?? 0));
  const peakOccupancy = Math.min(1, Math.max(0, input.peakOccupancy ?? 0));
  const peakRate = Math.max(0, input.peakNightlyRate ?? 0);
  const shoulderNights = 365 - peakNights;
  const bookedNights = peakNights > 0 ? peakNights * peakOccupancy + shoulderNights * occupancy : 365 * occupancy;
  const blendedRate = bookedNights > 0 && peakNights > 0
    ? (peakNights * peakOccupancy * peakRate + shoulderNights * occupancy * input.nightlyRate) / bookedNights
    : input.nightlyRate;
  const stays = bookedNights / stay;
  const grossRevenue = roundCents(bookedNights * blendedRate + stays * input.cleaningFeeCharged);
  const variableRate =
    input.hostFeeRate + input.managementRate + input.maintenanceRate + input.suppliesRate;
  const operatingCosts = roundCents(
    grossRevenue * variableRate +
      stays * input.cleaningCost +
      input.propertyTax +
      input.insurance +
      input.utilitiesMonthly * 12 +
      input.hoaMonthly * 12 +
      input.otherAnnual,
  );

  const noi = roundCents(grossRevenue - operatingCosts);
  const loanAmount = roundCents(input.purchasePrice * (1 - input.downPaymentPct));
  const monthlyMortgage = roundCents(monthlyPayment(loanAmount, input.interestRate, input.loanYears));
  const annualDebtService = roundCents(monthlyMortgage * 12);
  const cashFlow = roundCents(noi - annualDebtService);
  const cashInvested = roundCents(
    input.purchasePrice * input.downPaymentPct + input.closingCosts + input.furnishing,
  );

  const contributionPerNight =
    blendedRate * (1 - variableRate) +
    (input.cleaningFeeCharged - input.cleaningCost) / stay;
  const fixed =
    input.propertyTax +
    input.insurance +
    input.utilitiesMonthly * 12 +
    input.hoaMonthly * 12 +
    input.otherAnnual +
    annualDebtService;
  const breakEvenOccupancy =
    contributionPerNight > 0 ? fixed / (contributionPerNight * 365) : null;

  return {
    bookedNights,
    stays,
    grossRevenue,
    operatingCosts,
    noi,
    monthlyMortgage,
    annualDebtService,
    cashFlow,
    cashInvested,
    cashOnCash: cashInvested > 0 ? cashFlow / cashInvested : null,
    capRate: input.purchasePrice > 0 ? noi / input.purchasePrice : null,
    breakEvenOccupancy,
    loanAmount,
    depreciation: roundCents(Math.max(0, input.buildingBasis ?? 0) / 27.5),
    taxableIncome: roundCents(noi - Math.max(0, input.buildingBasis ?? 0) / 27.5),
  };
}
