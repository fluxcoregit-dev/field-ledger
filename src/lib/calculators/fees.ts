export function roundCents(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export type AppStoreInput = {
  price: number;
  commissionRate: number;
  units: number;
};

export function appStoreNet(input: AppStoreInput) {
  const price = Math.max(0, input.price);
  const rate = Math.min(1, Math.max(0, input.commissionRate));
  const units = Math.max(0, input.units);
  const commissionPerSale = roundCents(price * rate);
  const netPerSale = roundCents(price - commissionPerSale);
  return {
    commissionPerSale,
    netPerSale,
    gross: roundCents(price * units),
    commission: roundCents(commissionPerSale * units),
    net: roundCents(netPerSale * units),
    keepRate: price === 0 ? 0 : netPerSale / price,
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

export function compareProcessors(amount: number, transactions: number, international: boolean) {
  const stripe = PROCESSOR_RATES.find((rate) => rate.id === (international ? "stripe-international" : "stripe-domestic"));
  if (!stripe) throw new Error("Missing Stripe rate");
  const stripeResult = processorFee(amount, transactions, stripe);
  const paypal = PROCESSOR_RATES.filter((rate) => rate.id.startsWith("paypal")).map((rate) => {
    const adjusted = international ? { ...rate, percent: rate.percent + 0.015 } : rate;
    return { rate: adjusted, ...processorFee(amount, transactions, adjusted) };
  });
  return { stripe: { rate: stripe, ...stripeResult }, paypal };
}
