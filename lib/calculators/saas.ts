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
  const endingMrr = roundCents(
    start + input.newMrr + input.expansionMrr - input.contractionMrr - input.churnedMrr,
  );
  const customerChurn =
    input.startingCustomers > 0 ? input.lostCustomers / input.startingCustomers : null;
  const grossRevenueChurn =
    start > 0 ? (input.churnedMrr + input.contractionMrr) / start : null;
  const netRevenueChurn =
    start > 0 ? (input.churnedMrr + input.contractionMrr - input.expansionMrr) / start : null;
  const arpa = input.startingCustomers > 0 ? start / input.startingCustomers : null;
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
    nrr: start > 0 ? (start + input.expansionMrr - input.contractionMrr - input.churnedMrr) / start : null,
    lifetimeMonths,
    arpa,
    simpleLtv: lifetimeMonths && arpa ? roundCents(arpa * lifetimeMonths) : null,
    endingCustomers: Math.max(0, input.startingCustomers + input.newCustomers - input.lostCustomers),
  };
}
