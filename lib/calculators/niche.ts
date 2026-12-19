import { estimateFederalTax, roundCents, type FilingStatus } from "@/lib/tax-2026";
import { mileageDeduction } from "@/lib/calculators/mileage";

export type TokenModel = {
  id: string;
  name: string;
  provider: "OpenAI" | "Anthropic";
  input: number;
  output: number;
  cachedInput: number;
  longInput?: number;
  longOutput?: number;
  longCachedInput?: number;
  longAfterTokens?: number;
};

export const TOKEN_MODELS: TokenModel[] = [
  { id: "gpt-6-luna", name: "GPT-6 Luna", provider: "OpenAI", input: 0.1, output: 0.5, cachedInput: 0.01, longInput: 0.2, longOutput: 0.75, longCachedInput: 0.02, longAfterTokens: 272_000 },
  { id: "gpt-6.1-terra", name: "GPT-6.1 Terra", provider: "OpenAI", input: 1, output: 5, cachedInput: 0.05, longInput: 2, longOutput: 7.5, longCachedInput: 0.1, longAfterTokens: 272_000 },
  { id: "gpt-6.2-sol", name: "GPT-6.2 Sol", provider: "OpenAI", input: 2, output: 10, cachedInput: 0.1, longInput: 4, longOutput: 15, longCachedInput: 0.2, longAfterTokens: 272_000 },
  { id: "gpt-6.3-astra", name: "GPT-6.3 Astra", provider: "OpenAI", input: 8, output: 40, cachedInput: 0.4, longInput: 16, longOutput: 60, longCachedInput: 0.8, longAfterTokens: 272_000 },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", provider: "Anthropic", input: 0.1, output: 0.5, cachedInput: 0.01, longInput: 0.5, longOutput: 2.5, longCachedInput: 0.05, longAfterTokens: 100_000 },
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", provider: "Anthropic", input: 2, output: 10, cachedInput: 0.1 },
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", provider: "Anthropic", input: 4, output: 20, cachedInput: 0.2 },
];

export function tokenCost(input: {
  modelId: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  cachedShare: number;
}) {
  const model = TOKEN_MODELS.find((item) => item.id === input.modelId) ?? TOKEN_MODELS[0];
  const long = model.longAfterTokens !== undefined && input.inputTokens > model.longAfterTokens;
  const inputRate = long ? model.longInput! : model.input;
  const outputRate = long ? model.longOutput! : model.output;
  const cachedRate = long ? model.longCachedInput! : model.cachedInput;
  const cachedShare = Math.min(1, Math.max(0, input.cachedShare));
  const freshInput = input.inputTokens * (1 - cachedShare);
  const cachedInput = input.inputTokens * cachedShare;
  const perRequest =
    (freshInput / 1_000_000) * inputRate +
    (cachedInput / 1_000_000) * cachedRate +
    (input.outputTokens / 1_000_000) * outputRate;
  const requests = Math.max(0, input.requests);
  return {
    model,
    longContext: long,
    perRequest,
    monthly: perRequest * requests,
    inputRate,
    outputRate,
  };
}

export function etsyDigitalProfit(input: {
  price: number;
  salesTax: number;
  salesPerMonth: number;
  creationCost: number;
  offsiteAdsRate: number;
  includeListingFee: boolean;
}) {
  const price = Math.max(0, input.price);
  const salesTax = Math.max(0, input.salesTax);
  const listingFee = input.includeListingFee ? 0.2 : 0;
  const transactionFee = roundCents(price * 0.065);
  const processingFee = roundCents((price + salesTax) * 0.03 + 0.25);
  const offsiteAdsFee = roundCents(price * Math.max(0, input.offsiteAdsRate));
  const fees = roundCents(listingFee + transactionFee + processingFee + offsiteAdsFee);
  const profit = roundCents(price - fees - Math.max(0, input.creationCost));
  const sales = Math.max(0, input.salesPerMonth);
  return {
    listingFee,
    transactionFee,
    processingFee,
    offsiteAdsFee,
    fees,
    feeShare: price > 0 ? fees / price : null,
    profit,
    monthlyProfit: roundCents(profit * sales),
  };
}

export function doordashNet(input: {
  filingStatus: FilingStatus;
  basePay: number;
  tips: number;
  promotions: number;
  milesH1: number;
  milesH2: number;
  mpg: number;
  gasPrice: number;
  otherCosts: number;
  onlineHours: number;
  stateRate: number;
}) {
  const payouts = Math.max(0, input.basePay) + Math.max(0, input.tips) + Math.max(0, input.promotions);
  const miles = Math.max(0, input.milesH1) + Math.max(0, input.milesH2);
  const gallons = input.mpg > 0 ? miles / input.mpg : 0;
  const gasCost = roundCents(gallons * Math.max(0, input.gasPrice));
  const mileage = roundCents(mileageDeduction(input.milesH1, input.milesH2));
  const cashProfit = roundCents(payouts - gasCost - Math.max(0, input.otherCosts));
  const taxProfit = Math.max(0, roundCents(payouts - mileage - Math.max(0, input.otherCosts)));
  const tax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: taxProfit,
    stateRate: input.stateRate,
    applyQbi: true,
    materiallyParticipates: true,
  });
  const afterTax = roundCents(cashProfit - tax.totalTax);
  return {
    payouts: roundCents(payouts),
    gasCost,
    gallons: roundCents(gallons),
    mileage,
    cashProfit,
    taxProfit,
    seTax: roundCents(tax.se.seTax + tax.se.additionalMedicare),
    totalTax: tax.totalTax,
    quarterly: tax.quarterly,
    afterTax,
    hourlyCash: input.onlineHours > 0 ? cashProfit / input.onlineHours : null,
    hourlyAfterTax: input.onlineHours > 0 ? afterTax / input.onlineHours : null,
  };
}
