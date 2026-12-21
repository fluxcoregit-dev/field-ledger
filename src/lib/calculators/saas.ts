import { roundCents } from "@/lib/tax-2026";

export type SaasInput = {
  startingMrr: number;
  newMrr: number;
  expansionMrr: number;
  contractionMrr: number;
  churnedMrr: number;
  startingCustomers: number;
  lostCustomers: number;
  newCustomers: number;
  grossMargin?: number;
  cac?: number;
};

export type SaasResult = {
  endingMrr: number;
  arr: number;
  netNewMrr: number;
  customerChurn: number | null;
  annualizedCustomerChurn: number | null;
  grossRevenueChurn: number | null;
  netRevenueChurn: number | null;
  grr: number | null;
  nrr: number | null;
  lifetimeMonths: number | null;
  arpa: number | null;
  simpleLtv: number | null;
  marginLtv: number | null;
  cacPaybackMonths: number | null;
  churnBenchmark: string;
  nrrBenchmark: string;
  endingCustomers: number;
};

export function calculateSaas(input: SaasInput): SaasResult {
  const start = Math.max(0, input.startingMrr);
  const newMrr = Math.max(0, input.newMrr);
  const expansionMrr = Math.max(0, input.expansionMrr);
  const contractionMrr = Math.max(0, input.contractionMrr);
  const churnedMrr = Math.max(0, input.churnedMrr);
  const startingCustomers = Math.max(0, input.startingCustomers);
  const lostCustomers = Math.max(0, input.lostCustomers);
  const endingMrr = roundCents(start + newMrr + expansionMrr - contractionMrr - churnedMrr);
  const customerChurn = startingCustomers > 0 ? lostCustomers / startingCustomers : null;
  const grossRevenueChurn = start > 0 ? (churnedMrr + contractionMrr) / start : null;
  const netRevenueChurn = start > 0 ? (churnedMrr + contractionMrr - expansionMrr) / start : null;
  const arpa = startingCustomers > 0 ? start / startingCustomers : null;
  const lifetimeMonths = customerChurn && customerChurn > 0 ? 1 / customerChurn : null;
  const margin = Math.min(1, Math.max(0, input.grossMargin ?? 0));
  const cac = Math.max(0, input.cac ?? 0);
  const marginLtv = lifetimeMonths && arpa ? roundCents(arpa * margin * lifetimeMonths) : null;
  const monthlyGrossProfit = arpa ? arpa * margin : null;
  const nrr = start > 0 ? (start + expansionMrr - contractionMrr - churnedMrr) / start : null;
  return {
    endingMrr,
    arr: roundCents(endingMrr * 12),
    netNewMrr: roundCents(endingMrr - start),
    customerChurn,
    annualizedCustomerChurn:
      customerChurn === null ? null : 1 - Math.pow(1 - customerChurn, 12),
    grossRevenueChurn,
    netRevenueChurn,
    grr: grossRevenueChurn === null ? null : 1 - grossRevenueChurn,
    nrr,
    lifetimeMonths,
    arpa,
    simpleLtv: lifetimeMonths && arpa ? roundCents(arpa * lifetimeMonths) : null,
    marginLtv,
    cacPaybackMonths: cac > 0 && monthlyGrossProfit && monthlyGrossProfit > 0 ? cac / monthlyGrossProfit : null,
    churnBenchmark:
      customerChurn === null ? "Enter customers to place churn." : customerChurn <= 0.03 ? "At or under 3% monthly logo churn, a common healthy band for SMB SaaS." : customerChurn <= 0.07 ? "Between 3% and 7% monthly logo churn. Retention work usually pays back here." : "Above 7% monthly logo churn. The installed base is shrinking quickly.",
    nrrBenchmark:
      nrr === null ? "Enter starting MRR to place retention." : nrr >= 1 ? "NRR at or above 100%. The opening customers grew without new logos." : nrr >= 0.9 ? "NRR between 90% and 100%. Expansion is not fully covering churn." : "NRR under 90%. The opening cohort is losing revenue.",
    endingCustomers: Math.max(0, startingCustomers + Math.max(0, input.newCustomers) - lostCustomers),
  };
}
