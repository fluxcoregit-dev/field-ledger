import type { CalculatorCategory } from "@/config/calculators";

export const categoryStyle: Record<
  CalculatorCategory,
  { label: string; accent: string; pill: string; dot: string }
> = {
  "Tax and offers": {
    label: "Tax & Offers",
    accent: "#059669",
    pill: "bg-emerald-50 text-emerald-800",
    dot: "bg-emerald-600",
  },
  Driving: {
    label: "Gig & Driving",
    accent: "#D97706",
    pill: "bg-amber-50 text-amber-900",
    dot: "bg-amber-600",
  },
  "Marketplaces and payments": {
    label: "Marketplaces & Fees",
    accent: "#2563EB",
    pill: "bg-blue-50 text-blue-800",
    dot: "bg-blue-600",
  },
  Business: {
    label: "SaaS & AI",
    accent: "#4F46E5",
    pill: "bg-indigo-50 text-indigo-800",
    dot: "bg-indigo-600",
  },
};
