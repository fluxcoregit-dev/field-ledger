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
    description: "Estimate 2026 self-employment tax and quarterly payments for US freelancers.",
    audience: "Freelancers and 1099 contractors",
    category: "Tax and offers",
  },
  {
    slug: "1099-vs-w2",
    title: "1099 vs W-2 Offer Calculator",
    shortTitle: "1099 vs W-2",
    description: "Compare a W-2 salary with 1099 contract pay after tax, benefits, and expenses.",
    audience: "People choosing between a job and contract work",
    category: "Tax and offers",
  },
  {
    slug: "s-corp-salary-savings",
    title: "S Corp Reasonable Salary Savings Calculator",
    shortTitle: "S corp salary",
    description: "Compare sole-proprietor tax with payroll tax on an S corporation salary.",
    audience: "Profitable sole owners considering an S election",
    category: "Tax and offers",
  },
  {
    slug: "freelance-hourly-rate",
    title: "Freelance Hourly Rate Calculator",
    shortTitle: "Freelance rate",
    description: "Turn a take-home goal, expenses, and billable hours into an hourly rate.",
    audience: "Independent consultants and freelancers",
    category: "Tax and offers",
  },
  {
    slug: "rideshare-doordash-net-pay",
    title: "Rideshare and Delivery Driver Net Pay Calculator",
    shortTitle: "Driver net pay",
    description: "Compare two apps after platform fees, then split 2026 mileage at the July rate change.",
    audience: "Drivers comparing rideshare and delivery apps",
    category: "Driving",
  },
  {
    slug: "doordash-driver-net",
    title: "US DoorDash Driver Net Earnings After Gas and Self-Employment Tax",
    shortTitle: "DoorDash net pay",
    description: "Estimate DoorDash hourly pay after fuel or the IRS mileage deduction, and self-employment tax.",
    audience: "DoorDash drivers in the United States",
    category: "Driving",
  },
  {
    slug: "etsy-seller-profit",
    title: "Etsy Seller Profit Calculator",
    shortTitle: "Etsy profit",
    description: "Price one US Etsy order after listing, transaction, processing, and ad fees.",
    audience: "Etsy sellers",
    category: "Marketplaces and payments",
  },
  {
    slug: "etsy-digital-product-fees",
    title: "Etsy Digital Product Seller Fee and Profit Calculator",
    shortTitle: "Etsy digital fees",
    description: "Project monthly profit from digital downloads after Etsy fees and hosting cost.",
    audience: "Etsy printable and digital download sellers",
    category: "Marketplaces and payments",
  },
  {
    slug: "app-store-net-revenue",
    title: "App Store Net Revenue Calculator",
    shortTitle: "App Store net",
    description: "Estimate US App Store proceeds after Apple’s 15% or 30% commission.",
    audience: "iOS developers selling paid apps or in-app purchases",
    category: "Marketplaces and payments",
  },
  {
    slug: "stripe-vs-paypal-fees",
    title: "Stripe vs PayPal Merchant Fee Calculator",
    shortTitle: "Stripe vs PayPal",
    description: "Compare Stripe and PayPal fees on the same US order volume.",
    audience: "US merchants choosing a payment processor",
    category: "Marketplaces and payments",
  },
  {
    slug: "saas-churn-mrr",
    title: "SaaS Churn and MRR Calculator",
    shortTitle: "SaaS churn & MRR",
    description: "Turn one month of revenue and customers into MRR, churn, and retention.",
    audience: "SaaS founders and operators",
    category: "Business",
  },
  {
    slug: "airbnb-roi",
    title: "Airbnb ROI Calculator",
    shortTitle: "Airbnb ROI",
    description: "Estimate cash flow, cap rate, and break-even occupancy for a US rental.",
    audience: "Short-term rental buyers and hosts",
    category: "Business",
  },
  {
    slug: "openai-vs-claude-api-cost",
    title: "OpenAI vs Claude Token Cost Calculator",
    shortTitle: "OpenAI vs Claude cost",
    description: "Compare monthly OpenAI and Claude API cost from tokens and request volume.",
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
