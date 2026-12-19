import { airbnbGuide, saasGuide } from "@/lib/guides/business";
import { taxGuide } from "@/lib/guides/tax";
import { etsyGuide, offerGuide, rateGuide, rideshareGuide, scorpGuide } from "@/lib/guides/work";
import { appStoreGuide, processorGuide } from "@/lib/guides/fees";
import { doordashGuide, etsyDigitalGuide, tokenGuide } from "@/lib/guides/niche";

export type Guide = {
  explanation: { heading: string; paragraphs: string[] }[];
  faqs: { q: string; a: string }[];
};

const guides: Record<string, Guide> = {
  "freelance-self-employment-tax": taxGuide,
  "saas-churn-mrr": saasGuide,
  "airbnb-roi": airbnbGuide,
  "1099-vs-w2": offerGuide,
  "rideshare-doordash-net-pay": rideshareGuide,
  "s-corp-salary-savings": scorpGuide,
  "freelance-hourly-rate": rateGuide,
  "etsy-seller-profit": etsyGuide,
  "etsy-digital-product-fees": etsyDigitalGuide,
  "doordash-driver-net": doordashGuide,
  "openai-vs-claude-api-cost": tokenGuide,
  "app-store-net-revenue": appStoreGuide,
  "stripe-vs-paypal-fees": processorGuide,
};

export function getGuide(slug: string) {
  return guides[slug];
}

export function explanationWordCount(guide: Guide) {
  return guide.explanation
    .flatMap((section) => section.paragraphs)
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
}
