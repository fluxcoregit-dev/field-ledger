export type CalculatorCategory = "Tax and offers" | "Driving" | "Marketplaces and payments" | "Business";

export type CalculatorMeta = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  audience: string;
  category: CalculatorCategory;
};

export const calculators: CalculatorMeta[] = [
  {
    slug: "freelance-self-employment-tax",
    title: "US Freelance Self-Employment Tax Estimator",
    shortTitle: "Freelance SE tax",
    description:
      "Estimate 2026 self-employment tax, federal income tax, the deductible half, a simplified QBI deduction, and a quarterly set-aside.",
    audience: "Freelancers and 1099 contractors",
    category: "Tax and offers",
  },
  {
    slug: "1099-vs-w2",
    title: "1099 vs W-2 Offer Calculator",
    shortTitle: "1099 vs W-2",
    description:
      "Compare a salaried offer with contract pay after employee FICA, self-employment tax, federal income tax, benefits, and expenses.",
    audience: "People choosing between a job and contract work",
    category: "Tax and offers",
  },
  {
    slug: "s-corp-salary-savings",
    title: "S Corp Reasonable Salary Savings Calculator",
    shortTitle: "S corp salary",
    description:
      "Compare sole-proprietor self-employment tax with payroll tax on a reasonable S corporation salary, after employer tax and compliance cost.",
    audience: "Profitable sole owners considering an S election",
    category: "Tax and offers",
  },
  {
    slug: "freelance-hourly-rate",
    title: "Freelance Hourly Rate Calculator",
    shortTitle: "Freelance rate",
    description:
      "Work backward from a take-home goal, expenses, tax set-aside, weeks off, and billable share to an hourly rate, day rate, and weekly target.",
    audience: "Independent consultants and freelancers",
    category: "Tax and offers",
  },
  {
    slug: "rideshare-doordash-net-pay",
    title: "Rideshare and Delivery Driver Net Pay Calculator",
    shortTitle: "Driver net pay",
    description:
      "Separate cash profit from taxable profit using the 2026 IRS mileage rates, which changed on July 1, then estimate tax and hourly pay.",
    audience: "Uber, Lyft, DoorDash, and delivery drivers",
    category: "Driving",
  },
  {
    slug: "doordash-driver-net",
    title: "US DoorDash Driver Net Earnings After Gas and Self-Employment Tax",
    shortTitle: "DoorDash net pay",
    description:
      "Turn DoorDash base pay, tips, miles, MPG, and gas price into cash profit, the 2026 mileage deduction, self-employment tax, and hourly pay.",
    audience: "DoorDash drivers in the United States",
    category: "Driving",
  },
  {
    slug: "etsy-seller-profit",
    title: "Etsy Seller Profit Calculator",
    shortTitle: "Etsy profit",
    description:
      "Price one US Etsy order after the listing fee, 6.5% transaction fee, payment processing, optional Offsite Ads, materials, and shipping.",
    audience: "Etsy sellers",
    category: "Marketplaces and payments",
  },
  {
    slug: "etsy-digital-product-fees",
    title: "Etsy Digital Product Seller Fee and Profit Calculator",
    shortTitle: "Etsy digital fees",
    description:
      "See what a US Etsy download keeps after the $0.20 listing fee, 6.5% transaction fee, payment processing, and optional Offsite Ads.",
    audience: "Etsy printable and digital download sellers",
    category: "Marketplaces and payments",
  },
  {
    slug: "app-store-net-revenue",
    title: "App Store Net Revenue Calculator",
    shortTitle: "App Store net",
    description:
      "Estimate US App Store proceeds after Apple’s 15% or 30% commission, including the Small Business Program and subscriptions after the first year.",
    audience: "iOS developers selling paid apps or in-app purchases",
    category: "Marketplaces and payments",
  },
  {
    slug: "stripe-vs-paypal-fees",
    title: "Stripe vs PayPal Merchant Fee Calculator",
    shortTitle: "Stripe vs PayPal",
    description:
      "Compare US Stripe card fees with PayPal Checkout, PayPal card processing, and Expanded Checkout on the same order volume.",
    audience: "US merchants choosing a payment processor",
    category: "Marketplaces and payments",
  },
  {
    slug: "saas-churn-mrr",
    title: "SaaS Churn and MRR Calculator",
    shortTitle: "SaaS churn & MRR",
    description:
      "Turn one month of recurring revenue and customer counts into ending MRR, ARR, gross and net churn, NRR, and a simple lifetime value.",
    audience: "SaaS founders and operators",
    category: "Business",
  },
  {
    slug: "airbnb-roi",
    title: "Airbnb ROI Calculator",
    shortTitle: "Airbnb ROI",
    description:
      "Model a US short-term rental with occupancy, host fees, cleaning, mortgage, cap rate, cash-on-cash return, and break-even occupancy.",
    audience: "Short-term rental buyers and hosts",
    category: "Business",
  },
  {
    slug: "openai-vs-claude-api-cost",
    title: "OpenAI vs Claude Token Cost Calculator",
    shortTitle: "OpenAI vs Claude cost",
    description:
      "Compare monthly API cost for GPT-6 and Claude 5.5 models from input tokens, output tokens, request volume, and prompt caching.",
    audience: "Developers choosing an AI API",
    category: "Business",
  },
];

export const calculatorCategories: CalculatorCategory[] = [
  "Tax and offers",
  "Driving",
  "Marketplaces and payments",
  "Business",
];

export function getCalculator(slug: string) {
  return calculators.find((item) => item.slug === slug);
}

export function relatedCalculators(slug: string, limit = 3) {
  const current = getCalculator(slug);
  if (!current) return [];
  const same = calculators.filter((item) => item.slug !== slug && item.category === current.category);
  const rest = calculators.filter((item) => item.slug !== slug && item.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}
