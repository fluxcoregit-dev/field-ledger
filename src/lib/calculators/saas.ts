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
    nrr: start > 0 ? (start + expansionMrr - contractionMrr - churnedMrr) / start : null,
    lifetimeMonths,
    arpa,
    simpleLtv: lifetimeMonths && arpa ? roundCents(arpa * lifetimeMonths) : null,
    endingCustomers: Math.max(0, startingCustomers + Math.max(0, input.newCustomers) - lostCustomers),
  };
}
