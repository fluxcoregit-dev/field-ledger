import { roundCents } from "@/lib/tax-2026";

export type EtsyShop = {
  id: string;
  label: string;
  processingRate: number;
  processingFixed: number;
  fixedCurrency: string;
  regulatoryRate: number;
};

const euroShop = (id: string, label: string, regulatoryRate = 0): EtsyShop => ({
  id,
  label,
  processingRate: 0.04,
  processingFixed: 0.3,
  fixedCurrency: "EUR",
  regulatoryRate,
});

const usdShop = (id: string, label: string, processingRate: number): EtsyShop => ({
  id,
  label,
  processingRate,
  processingFixed: 0.3,
  fixedCurrency: "USD",
  regulatoryRate: 0,
});

export const ETSY_SHOPS: EtsyShop[] = [
  { id: "us", label: "United States", processingRate: 0.03, processingFixed: 0.25, fixedCurrency: "USD", regulatoryRate: 0 },
  { id: "au-domestic", label: "Australia, domestic order", processingRate: 0.03, processingFixed: 0.25, fixedCurrency: "AUD", regulatoryRate: 0 },
  { id: "au-international", label: "Australia, international order", processingRate: 0.04, processingFixed: 0.25, fixedCurrency: "AUD", regulatoryRate: 0 },
  { id: "ca-domestic", label: "Canada, domestic or US order", processingRate: 0.03, processingFixed: 0.25, fixedCurrency: "CAD", regulatoryRate: 0.005 },
  { id: "ca-international", label: "Canada, international order", processingRate: 0.04, processingFixed: 0.25, fixedCurrency: "CAD", regulatoryRate: 0.005 },
  { id: "gb", label: "United Kingdom", processingRate: 0.04, processingFixed: 0.2, fixedCurrency: "GBP", regulatoryRate: 0.0048 },
  euroShop("at", "Austria"),
  euroShop("be", "Belgium"),
  euroShop("bg", "Bulgaria"),
  euroShop("hr", "Croatia"),
  euroShop("cy", "Cyprus"),
  euroShop("cz", "Czech Republic"),
  euroShop("ee", "Estonia"),
  euroShop("fi", "Finland"),
  euroShop("fr", "France", 0.0114),
  euroShop("de", "Germany"),
  euroShop("gr", "Greece"),
  euroShop("hu", "Hungary", 0.0197),
  euroShop("ie", "Ireland"),
  euroShop("it", "Italy", 0.008),
  euroShop("lv", "Latvia"),
  euroShop("lt", "Lithuania"),
  euroShop("lu", "Luxembourg"),
  euroShop("mt", "Malta"),
  euroShop("nl", "Netherlands"),
  euroShop("pl", "Poland"),
  euroShop("pt", "Portugal"),
  euroShop("ro", "Romania"),
  euroShop("sk", "Slovakia"),
  euroShop("si", "Slovenia"),
  euroShop("es", "Spain", 0.0088),
  { id: "dk", label: "Denmark", processingRate: 0.04, processingFixed: 2.5, fixedCurrency: "DKK", regulatoryRate: 0 },
  { id: "hk", label: "Hong Kong", processingRate: 0.044, processingFixed: 2, fixedCurrency: "HKD", regulatoryRate: 0 },
  { id: "in", label: "India", processingRate: 0.05, processingFixed: 25, fixedCurrency: "INR", regulatoryRate: 0.0005 },
  { id: "id", label: "Indonesia", processingRate: 0.045, processingFixed: 7000, fixedCurrency: "IDR", regulatoryRate: 0 },
  { id: "il", label: "Israel", processingRate: 0.045, processingFixed: 2, fixedCurrency: "ILS", regulatoryRate: 0 },
  { id: "jp", label: "Japan", processingRate: 0.06, processingFixed: 0.3, fixedCurrency: "USD", regulatoryRate: 0 },
  { id: "my", label: "Malaysia", processingRate: 0.045, processingFixed: 2, fixedCurrency: "MYR", regulatoryRate: 0 },
  { id: "mx", label: "Mexico", processingRate: 0.045, processingFixed: 8, fixedCurrency: "MXN", regulatoryRate: 0 },
  { id: "ma", label: "Morocco", processingRate: 0.045, processingFixed: 5, fixedCurrency: "MAD", regulatoryRate: 0 },
  { id: "nz-domestic", label: "New Zealand, domestic order", processingRate: 0.03, processingFixed: 0.3, fixedCurrency: "NZD", regulatoryRate: 0 },
  { id: "nz-international", label: "New Zealand, international order", processingRate: 0.04, processingFixed: 0.3, fixedCurrency: "NZD", regulatoryRate: 0 },
  { id: "no", label: "Norway", processingRate: 0.04, processingFixed: 2.5, fixedCurrency: "NOK", regulatoryRate: 0 },
  { id: "ph", label: "Philippines", processingRate: 0.045, processingFixed: 25, fixedCurrency: "PHP", regulatoryRate: 0 },
  { id: "sg", label: "Singapore", processingRate: 0.044, processingFixed: 0.35, fixedCurrency: "SGD", regulatoryRate: 0 },
  { id: "za", label: "South Africa", processingRate: 0.045, processingFixed: 8, fixedCurrency: "ZAR", regulatoryRate: 0 },
  { id: "se", label: "Sweden", processingRate: 0.04, processingFixed: 3, fixedCurrency: "SEK", regulatoryRate: 0 },
  { id: "ch", label: "Switzerland", processingRate: 0.04, processingFixed: 0.5, fixedCurrency: "CHF", regulatoryRate: 0 },
  { id: "th", label: "Thailand", processingRate: 0.06, processingFixed: 0.3, fixedCurrency: "USD", regulatoryRate: 0 },
  { id: "tr", label: "Türkiye", processingRate: 0.065, processingFixed: 14, fixedCurrency: "TRY", regulatoryRate: 0.0167 },
  { id: "ua", label: "Ukraine", processingRate: 0.06, processingFixed: 0.3, fixedCurrency: "USD", regulatoryRate: 0 },
  { id: "vn", label: "Vietnam", processingRate: 0.045, processingFixed: 11500, fixedCurrency: "VND", regulatoryRate: 0.0124 },
  usdShop("ar", "Argentina", 0.065),
  usdShop("br", "Brazil", 0.065),
  usdShop("cl", "Chile", 0.065),
  usdShop("cn", "China", 0.065),
  usdShop("eg", "Egypt", 0.065),
  usdShop("ge", "Georgia", 0.065),
  usdShop("kz", "Kazakhstan", 0.065),
  usdShop("pk", "Pakistan", 0.065),
  usdShop("pe", "Peru", 0.065),
  usdShop("rs", "Serbia", 0.065),
  usdShop("kr", "South Korea", 0.065),
  usdShop("ae", "United Arab Emirates", 0.065),
];

export function etsyShop(id: string | undefined): EtsyShop {
  return ETSY_SHOPS.find((shop) => shop.id === id) ?? ETSY_SHOPS[0];
}

export type EtsyInput = {
  itemPrice: number;
  shippingCharged: number;
  salesTax: number;
  cogs: number;
  shippingCost: number;
  offsiteAdsRate: number;
  includeListingFee: boolean;
  extraUnits?: number;
  currencyConversion?: boolean;
  etsyAds?: number;
  shopId?: string;
  processingFixed?: number;
};

export type EtsyResult = {
  orderTotal: number;
  listingFee: number;
  transactionFee: number;
  processingFee: number;
  offsiteAdsFee: number;
  conversionFee: number;
  etsyAds: number;
  regulatoryFee: number;
  processingRate: number;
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
  const extraUnits = Math.max(0, input.extraUnits ?? 0);
  const shop = etsyShop(input.shopId);
  const listingFee = input.includeListingFee ? roundCents(0.2 * (1 + extraUnits)) : 0;
  const transactionFee = roundCents(goods * 0.065);
  const fixedFee = input.processingFixed ?? (shop.fixedCurrency === "USD" ? shop.processingFixed : 0);
  const processingFee = roundCents(orderTotal * shop.processingRate + Math.max(0, fixedFee));
  const offsiteAdsFee = Math.min(100, roundCents(goods * Math.max(0, input.offsiteAdsRate)));
  const conversionFee = input.currencyConversion ? roundCents(goods * 0.025) : 0;
  const etsyAds = Math.max(0, input.etsyAds ?? 0);
  const regulatoryFee = roundCents(goods * shop.regulatoryRate);
  const totalFees = roundCents(listingFee + transactionFee + processingFee + offsiteAdsFee + conversionFee + etsyAds + regulatoryFee);
  const payout = roundCents(orderTotal - totalFees);
  const profit = roundCents(goods - input.cogs - input.shippingCost - totalFees);
  return {
    orderTotal: roundCents(orderTotal),
    listingFee,
    transactionFee,
    processingFee,
    offsiteAdsFee,
    conversionFee,
    etsyAds: roundCents(etsyAds),
    regulatoryFee,
    processingRate: shop.processingRate,
    totalFees,
    payout,
    profit,
    margin: goods > 0 ? profit / goods : null,
  };
}
