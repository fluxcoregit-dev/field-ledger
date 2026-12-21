import { etsyShop } from "@/lib/calculators/etsy";
import { estimateFederalTax, roundCents, type FilingStatus } from "@/lib/tax-2026";

export type TokenModel = {
  id: string;
  name: string;
  provider: "OpenAI" | "Anthropic" | "Google";
  input: number;
  output: number;
  cachedInput: number;
  cacheWrite: number;
  batchInput?: number;
  batchOutput?: number;
  longInput?: number;
  longOutput?: number;
  longCachedInput?: number;
  longCacheWrite?: number;
  longAfterTokens?: number;
};

export const TOKEN_MODELS: TokenModel[] = [
  { id: "gpt-6-luna", name: "GPT-6 Luna", provider: "OpenAI", input: 0.1, output: 0.5, cachedInput: 0.01, cacheWrite: 0.125, batchInput: 0.05, batchOutput: 0.25, longInput: 0.2, longOutput: 0.75, longCachedInput: 0.02, longCacheWrite: 0.25, longAfterTokens: 272_000 },
  { id: "gpt-6.1-terra", name: "GPT-6.1 Terra", provider: "OpenAI", input: 1, output: 5, cachedInput: 0.05, cacheWrite: 1.25, batchInput: 0.5, batchOutput: 2.5, longInput: 2, longOutput: 7.5, longCachedInput: 0.1, longCacheWrite: 2.5, longAfterTokens: 272_000 },
  { id: "gpt-6.2-sol", name: "GPT-6.2 Sol", provider: "OpenAI", input: 2, output: 10, cachedInput: 0.1, cacheWrite: 2.5, batchInput: 1, batchOutput: 5, longInput: 4, longOutput: 15, longCachedInput: 0.2, longCacheWrite: 5, longAfterTokens: 272_000 },
  { id: "gpt-6.3-astra", name: "GPT-6.3 Astra", provider: "OpenAI", input: 8, output: 40, cachedInput: 0.4, cacheWrite: 10, batchInput: 4, batchOutput: 20, longInput: 16, longOutput: 60, longCachedInput: 0.8, longCacheWrite: 20, longAfterTokens: 272_000 },
  { id: "claude-haiku-5-5", name: "Claude Haiku 5.5", provider: "Anthropic", input: 0.1, output: 0.5, cachedInput: 0.01, cacheWrite: 0.125, batchInput: 0.05, batchOutput: 0.25, longInput: 0.5, longOutput: 2.5, longCachedInput: 0.05, longCacheWrite: 0.625, longAfterTokens: 100_000 },
  { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", provider: "Anthropic", input: 2, output: 10, cachedInput: 0.1, cacheWrite: 2.5, batchInput: 1, batchOutput: 5 },
  { id: "claude-opus-5-5", name: "Claude Opus 5.5", provider: "Anthropic", input: 4, output: 20, cachedInput: 0.2, cacheWrite: 5, batchInput: 2, batchOutput: 10 },
  { id: "claude-fable-5-2", name: "Claude Fable 5.2", provider: "Anthropic", input: 8, output: 40, cachedInput: 0.2, cacheWrite: 10, batchInput: 4, batchOutput: 20 },
  { id: "gemini-4-carbon", name: "Gemini 4 Carbon", provider: "Google", input: 4, output: 20, cachedInput: 0.2, cacheWrite: 4 },
  { id: "gemini-4-neon", name: "Gemini 4 Neon", provider: "Google", input: 3, output: 15, cachedInput: 0.15, cacheWrite: 3 },
  { id: "gemini-4-helium", name: "Gemini 4 Helium", provider: "Google", input: 1.5, output: 7.5, cachedInput: 0.075, cacheWrite: 1.5 },
];

export function tokenCost(input: {
  modelId: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  cachedShare: number;
  cacheWriteShare?: number;
  batch?: boolean;
}) {
  const model = TOKEN_MODELS.find((item) => item.id === input.modelId) ?? TOKEN_MODELS[0];
  const long = model.longAfterTokens !== undefined && input.inputTokens > model.longAfterTokens;
  const batch = Boolean(input.batch) && model.batchInput !== undefined && !long;
  const inputRate = batch ? model.batchInput! : long ? model.longInput! : model.input;
  const outputRate = batch ? model.batchOutput! : long ? model.longOutput! : model.output;
  const cachedRate = long ? model.longCachedInput! : model.cachedInput;
  const writeRate = long ? (model.longCacheWrite ?? model.cacheWrite) : model.cacheWrite;
  const cachedShare = Math.min(1, Math.max(0, input.cachedShare));
  const writeShare = Math.min(1 - cachedShare, Math.max(0, input.cacheWriteShare ?? 0));
  const freshInput = input.inputTokens * (1 - cachedShare - writeShare);
  const cachedInput = input.inputTokens * cachedShare;
  const writtenInput = input.inputTokens * writeShare;
  const perRequest =
    (freshInput / 1_000_000) * inputRate +
    (cachedInput / 1_000_000) * cachedRate +
    (writtenInput / 1_000_000) * writeRate +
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
  quantitySoldPerMonth: number;
  hostingCostPerOrder: number;
  offsiteAdsRate: number;
  includeListingFee: boolean;
  extraUnits?: number;
  currencyConversion?: boolean;
  etsyAds?: number;
  shopId?: string;
  processingFixed?: number;
}) {
  const price = Math.max(0, input.price);
  const salesTax = Math.max(0, input.salesTax);
  const hostingCost = Math.max(0, input.hostingCostPerOrder);
  const extraUnits = Math.max(0, input.extraUnits ?? 0);
  const shop = etsyShop(input.shopId);
  const listingFee = input.includeListingFee ? roundCents(0.2 * (1 + extraUnits)) : 0;
  const transactionFee = roundCents(price * 0.065);
  const fixedFee = input.processingFixed ?? (shop.fixedCurrency === "USD" ? shop.processingFixed : 0);
  const processingFee = roundCents((price + salesTax) * shop.processingRate + Math.max(0, fixedFee));
  const offsiteAdsFee = Math.min(100, roundCents(price * Math.max(0, input.offsiteAdsRate)));
  const conversionFee = input.currencyConversion ? roundCents(price * 0.025) : 0;
  const etsyAds = Math.max(0, input.etsyAds ?? 0);
  const regulatoryFee = roundCents(price * shop.regulatoryRate);
  const fees = roundCents(listingFee + transactionFee + processingFee + offsiteAdsFee + conversionFee + etsyAds + regulatoryFee);
  const profit = roundCents(price - fees - hostingCost);
  const quantity = Math.max(0, input.quantitySoldPerMonth);
  return {
    listingFee,
    transactionFee,
    processingFee,
    offsiteAdsFee,
    conversionFee,
    etsyAds: roundCents(etsyAds),
    regulatoryFee,
    processingRate: shop.processingRate,
    fees,
    hostingCost: roundCents(hostingCost),
    feeShare: price > 0 ? fees / price : null,
    profit,
    monthlyProfit: roundCents(profit * quantity),
  };
}

export function doordashNet(input: {
  filingStatus: FilingStatus;
  basePay: number;
  tips: number;
  promotions: number;
  activeHours: number;
  miles: number;
  gallons: number;
  gasPrice: number;
  availableHours?: number;
  deductionMethod: "fuel" | "mileage" | "blend";
  mileageRate: number;
  milesH1?: number;
  milesH2?: number;
  carCostPerMile?: number;
  otherCosts: number;
  stateRate: number;
  stateCode?: string;
  w2Wages?: number;
}) {
  const payouts = Math.max(0, input.basePay) + Math.max(0, input.tips) + Math.max(0, input.promotions);
  const gallons = Math.max(0, input.gallons);
  const gasCost = roundCents(gallons * Math.max(0, input.gasPrice));
  const miles = Math.max(0, input.miles);
  const milesH1 = Math.max(0, input.milesH1 ?? 0);
  const milesH2 = Math.max(0, input.milesH2 ?? 0);
  const mileage = input.deductionMethod === "blend"
    ? roundCents((milesH1 || milesH2 ? milesH1 : miles / 2) * 0.725 + (milesH1 || milesH2 ? milesH2 : miles / 2) * 0.76)
    : roundCents(miles * Math.max(0, input.mileageRate));
  const otherCosts = Math.max(0, input.otherCosts);
  const carWear = roundCents(miles * Math.max(0, input.carCostPerMile ?? 0));
  const vehicleDeduction = input.deductionMethod === "fuel" ? gasCost : mileage;
  const cashProfit = roundCents(payouts - gasCost - carWear - otherCosts);
  const taxProfit = Math.max(0, roundCents(payouts - vehicleDeduction - otherCosts));
  const tax = estimateFederalTax({
    filingStatus: input.filingStatus,
    netProfit: taxProfit,
    w2Wages: input.w2Wages,
    stateRate: input.stateRate,
    stateCode: input.stateCode,
    applyQbi: true,
    materiallyParticipates: true,
    qualifiedTips: Math.max(0, input.tips),
  });
  const afterTax = roundCents(cashProfit - tax.totalTax);
  const hours = Math.max(0, input.availableHours && input.availableHours > 0 ? input.availableHours : input.activeHours);
  return {
    payouts: roundCents(payouts),
    gasCost,
    gallons: roundCents(gallons),
    mileage,
    carWear,
    vehicleDeduction,
    cashProfit,
    taxProfit,
    tipsDeduction: tax.tipsDeduction,
    seTax: roundCents(tax.se.seTax + tax.se.additionalMedicare),
    totalTax: tax.totalTax,
    quarterly: tax.quarterly,
    afterTax,
    hourlyAfterFuel: hours > 0 ? cashProfit / hours : null,
    hourlyAfterTax: hours > 0 ? afterTax / hours : null,
  };
}
