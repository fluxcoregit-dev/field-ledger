export function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export type Storefront = "us" | "eu" | "jp" | "cn";
export type SalePath = "iap" | "subscription-renewal" | "link-out";

export type AppStoreInput = {
  price: number;
  commissionRate: number;
  units: number;
  storefront?: Storefront;
  program?: "small" | "standard";
  path?: SalePath;
  annualProceeds?: number;
};

export function appStoreRate(input: {
  storefront: Storefront;
  program: "small" | "standard";
  path: SalePath;
}): { rate: number; note: string } {
  const small = input.program === "small" || input.path === "subscription-renewal";
  if (input.storefront === "us" && input.path === "link-out") {
    return {
      rate: 0,
      note: "As of 21 December 2026, a US link-out has no Apple commission. Apple’s proposed 15%, 10%, and 5% rates are not approved.",
    };
  }
  if (input.storefront === "eu") {
    if (input.path === "link-out") return { rate: small ? 0.1 : 0.15, note: "EU store services commission from 1 October 2026." };
    return { rate: small ? 0.15 : 0.26, note: "EU Apple In-App Purchase commission from 1 October 2026." };
  }
  if (input.storefront === "jp") {
    if (input.path === "link-out") return { rate: small ? 0.1 : 0.15, note: "Japan store services commission. This path does not add Apple’s 5% payment processing." };
    return { rate: (small ? 0.1 : 0.21) + 0.05, note: "Japan App Store commission plus 5% Apple payment processing." };
  }
  if (input.storefront === "cn") {
    return { rate: small ? 0.12 : 0.25, note: "China mainland commission from 15 March 2026." };
  }
  return { rate: small ? 0.15 : 0.3, note: "United States App Store commission." };
}

export function appStoreNet(input: AppStoreInput) {
  const price = Math.max(0, input.price);
  const units = Math.max(0, input.units);
  const storefront = input.storefront ?? "us";
  const program = input.program ?? (input.commissionRate <= 0.15 ? "small" : "standard");
  const path = input.path ?? "iap";
  const scheduled = input.storefront ? appStoreRate({ storefront, program, path }) : { rate: Math.min(1, Math.max(0, input.commissionRate)), note: "United States App Store commission." };
  const annualProceeds = Math.max(0, input.annualProceeds ?? 0);
  const overLimit = program === "small" && annualProceeds > 1_000_000;
  const rate = overLimit && path !== "link-out" ? appStoreRate({ storefront, program: "standard", path }).rate : scheduled.rate;
  const commissionPerSale = roundCents(price * rate);
  const netPerSale = roundCents(price - commissionPerSale);
  return {
    commissionPerSale,
    netPerSale,
    gross: roundCents(price * units),
    commission: roundCents(commissionPerSale * units),
    net: roundCents(netPerSale * units),
    keepRate: price === 0 ? 0 : netPerSale / price,
    rate,
    note: overLimit ? "Proceeds entered are over $1 million, so the standard rate is used." : scheduled.note,
    overLimit,
  };
}

export type ProcessorRate = {
  id: string;
  name: string;
  percent: number;
  fixed: number;
};

export const PROCESSOR_RATES: ProcessorRate[] = [
  { id: "stripe-domestic", name: "Stripe domestic card", percent: 0.029, fixed: 0.3 },
  { id: "stripe-international", name: "Stripe international card", percent: 0.044, fixed: 0.3 },
  { id: "paypal-checkout", name: "PayPal Checkout", percent: 0.0349, fixed: 0.49 },
  { id: "paypal-card", name: "PayPal Checkout card", percent: 0.0299, fixed: 0.49 },
  { id: "paypal-expanded", name: "PayPal Expanded Checkout card", percent: 0.0289, fixed: 0.29 },
];

export function processorFee(amount: number, transactions: number, rate: ProcessorRate) {
  const order = Math.max(0, amount);
  const count = Math.max(0, transactions);
  const feePerSale = roundCents(order * rate.percent + rate.fixed);
  const fees = roundCents(feePerSale * count);
  const gross = roundCents(order * count);
  return {
    feePerSale,
    fees,
    gross,
    net: roundCents(gross - fees),
  };
}

export function chargeToReceive(net: number, rate: ProcessorRate): number {
  const target = Math.max(0, net);
  if (rate.percent >= 1) return target;
  return roundCents((target + rate.fixed) / (1 - rate.percent));
}

export function compareProcessors(
  amount: number,
  transactions: number,
  international: boolean,
  options?: {
    convertCurrency?: boolean;
    reverseNet?: number;
    stripePercent?: number;
    stripeFixed?: number;
    paypalCheckoutPercent?: number;
    paypalCheckoutFixed?: number;
  },
) {
  const stripeBase = PROCESSOR_RATES.find((rate) => rate.id === (international ? "stripe-international" : "stripe-domestic"));
  if (!stripeBase) throw new Error("Missing Stripe rate");
  const conversion = options?.convertCurrency ? (international ? 0.01 : 0) : 0;
  const stripe = {
    ...stripeBase,
    percent: (options?.stripePercent ?? stripeBase.percent) + conversion,
    fixed: options?.stripeFixed ?? stripeBase.fixed,
  };
  const stripeResult = processorFee(amount, transactions, stripe);
  const paypal = PROCESSOR_RATES.filter((rate) => rate.id.startsWith("paypal")).map((rate) => {
    const checkoutOverride = rate.id === "paypal-checkout";
    const adjusted = {
      ...rate,
      percent:
        (checkoutOverride && options?.paypalCheckoutPercent !== undefined ? options.paypalCheckoutPercent : rate.percent) +
        (international ? 0.015 : 0) +
        (options?.convertCurrency ? 0.03 : 0),
      fixed: checkoutOverride && options?.paypalCheckoutFixed !== undefined ? options.paypalCheckoutFixed : rate.fixed,
    };
    return { rate: adjusted, ...processorFee(amount, transactions, adjusted) };
  });
  const ranked = [{ id: stripe.id, name: stripe.name, fees: stripeResult.fees }, ...paypal.map((item) => ({ id: item.rate.id, name: item.rate.name, fees: item.fees }))];
  const cheapest = ranked.reduce((best, item) => (item.fees < best.fees ? item : best));
  const reverseRate = stripe;
  return {
    stripe: { rate: stripe, ...stripeResult },
    paypal,
    cheapest,
    chargeForNet: options?.reverseNet ? chargeToReceive(options.reverseNet, reverseRate) : null,
  };
}
