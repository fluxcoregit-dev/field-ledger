import { roundCents } from "@/lib/tax-2026";

export type EtsyInput = {
  itemPrice: number;
  shippingCharged: number;
  salesTax: number;
  cogs: number;
  shippingCost: number;
  offsiteAdsRate: number;
  includeListingFee: boolean;
};

export type EtsyResult = {
  orderTotal: number;
  listingFee: number;
  transactionFee: number;
  processingFee: number;
  offsiteAdsFee: number;
  totalFees: number;
  payout: number;
  profit: number;
  margin: number | null;
};

export function calculateEtsy(input: EtsyInput): EtsyResult {
  const item = Math.max(0, input.itemPrice);
  const shippingCharged = Math.max(0, input.shippingCharged);
  const salesTax = Math.max(0, input.salesTax);
  const goods = item + shippingCharged;
  const orderTotal = goods + salesTax;
  const listingFee = input.includeListingFee ? 0.2 : 0;
  const transactionFee = roundCents(goods * 0.065);
  const processingFee = roundCents(orderTotal * 0.03 + 0.25);
  const offsiteAdsFee = roundCents(goods * Math.max(0, input.offsiteAdsRate));
  const totalFees = roundCents(listingFee + transactionFee + processingFee + offsiteAdsFee);
  const payout = roundCents(orderTotal - totalFees);
  const profit = roundCents(goods - input.cogs - input.shippingCost - totalFees);
  return {
    orderTotal: roundCents(orderTotal),
    listingFee,
    transactionFee,
    processingFee,
    offsiteAdsFee,
    totalFees,
    payout,
    profit,
    margin: goods > 0 ? profit / goods : null,
  };
}
