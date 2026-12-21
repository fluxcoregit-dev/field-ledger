export type CalculatorCategory = "Tax and offers" | "Driving" | "Marketplaces and payments" | "Business";

export type CalculatorMeta = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  audience: string;
  category: CalculatorCategory;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  lead: string;
  lastUpdated: string;
};

const updated = "2026-12-21";

export const calculators: CalculatorMeta[] = [
  {
    slug: "freelance-self-employment-tax",
    title: "US Freelance Self-Employment Tax Estimator",
    shortTitle: "Freelance SE tax",
    description: "Estimate 2026 self-employment tax and quarterly payments for US freelancers.",
    audience: "Freelancers and 1099 contractors",
    category: "Tax and offers",
    h1: "Freelance Self-Employment Tax Calculator for 2026",
    seoTitle: "Freelance Self-Employment Tax Calculator (2026 US)",
    metaDescription:
      "Estimate 2026 US self-employment tax, quarterly payments, and take-home pay using Schedule SE rules. Free, instant browser calculation—no signup.",
    primaryKeyword: "freelance self-employment tax calculator",
    secondaryKeywords: ["1099 quarterly tax estimator", "schedule SE calculator", "self employed tax UK US"],
    lead: "This freelance self-employment tax calculator estimates the 2026 bill on Schedule C profit, including the Schedule SE factor, the Social Security wage base, and a simple quarterly set-aside. Freelancers comparing a 1099 quarterly tax estimator with income tax can see both pieces before money is moved to a tax account.",
    lastUpdated: updated,
  },
  {
    slug: "1099-vs-w2",
    title: "1099 vs W-2 Offer Calculator",
    shortTitle: "1099 vs W-2",
    description: "Compare a W-2 salary with 1099 contract pay after tax, benefits, and expenses.",
    audience: "People choosing between a job and contract work",
    category: "Tax and offers",
    h1: "1099 vs W-2 Offer Calculator for 2026 Take-Home Pay",
    seoTitle: "1099 vs W-2 Offer Calculator (2026 US Tax & Take-Home)",
    metaDescription:
      "Compare a 1099 contract offer with a W-2 salary after 2026 federal tax, benefits, and business expenses. Free, instant browser calculation—no signup.",
    primaryKeyword: "1099 vs W-2 offer calculator",
    secondaryKeywords: ["contractor vs employee take home pay", "1099 vs salary calculator", "contract vs permanent pay"],
    lead: "This 1099 vs W-2 offer calculator turns a contract rate and a salary into contractor vs employee take home pay. It applies 2026 employee FICA, self-employment tax, benefits, and business costs so the higher 1099 number can be compared with what a W-2 job actually leaves.",
    lastUpdated: updated,
  },
  {
    slug: "s-corp-salary-savings",
    title: "S Corp Reasonable Salary Savings Calculator",
    shortTitle: "S corp salary",
    description: "Compare sole-proprietor tax with payroll tax on an S corporation salary.",
    audience: "Profitable sole owners considering an S election",
    category: "Tax and offers",
    h1: "S-Corp Salary Tax Savings Calculator for 2026",
    seoTitle: "S-Corp vs LLC Salary Tax Savings Calculator (2026)",
    metaDescription:
      "Compare 2026 sole-proprietor self-employment tax with S corp payroll tax on a reasonable owner salary. Free, instant browser calculation—no signup.",
    primaryKeyword: "S-corp salary tax savings calculator",
    secondaryKeywords: ["S corp vs LLC tax", "reasonable salary calculator", "S corporation payroll tax"],
    lead: "This S-corp salary tax savings calculator compares sole-proprietor self-employment tax with payroll tax on a reasonable W-2 salary. Owners weighing an S corp vs LLC tax result can see the 2026 payroll-tax difference after the extra filing cost.",
    lastUpdated: updated,
  },
  {
    slug: "freelance-hourly-rate",
    title: "Freelance Hourly Rate Calculator",
    shortTitle: "Freelance rate",
    description: "Turn a take-home goal, expenses, and billable hours into an hourly rate.",
    audience: "Independent consultants and freelancers",
    category: "Tax and offers",
    h1: "Freelance Hourly Rate Calculator for a 2026 Take-Home Goal",
    seoTitle: "Freelance Hourly Rate Calculator (2026 Take-Home)",
    metaDescription:
      "Turn a 2026 take-home goal, expenses, tax set-aside, and billable hours into a freelance hourly rate. Free, instant browser calculation—no signup.",
    primaryKeyword: "freelance hourly rate calculator",
    secondaryKeywords: ["consultant day rate calculator", "freelance pricing calculator", "billable hours rate"],
    lead: "This freelance hourly rate calculator works backward from a take-home goal, annual expenses, a tax set-aside, and billable hours. Consultants who also price a day rate can see the hourly figure that still covers unpaid admin time.",
    lastUpdated: updated,
  },
  {
    slug: "rideshare-doordash-net-pay",
    title: "Rideshare and Delivery Driver Net Pay Calculator",
    shortTitle: "Driver net pay",
    description: "Compare two apps after platform fees, then split 2026 mileage at the July rate change.",
    audience: "Drivers comparing rideshare and delivery apps",
    category: "Driving",
    h1: "Rideshare and DoorDash Net Pay Calculator for 2026",
    seoTitle: "Rideshare and DoorDash Net Pay Calculator (2026)",
    metaDescription:
      "Compare two driving apps after platform fees, the 2026 IRS mileage rates, and estimated self-employment tax. Free, instant browser calculation—no signup.",
    primaryKeyword: "rideshare net pay calculator",
    secondaryKeywords: ["DoorDash vs Uber driver pay", "gig driver mileage calculator", "delivery driver take home pay"],
    lead: "This rideshare net pay calculator compares two apps after platform fees, then splits 2026 business miles at the July IRS rate change. Drivers checking DoorDash vs Uber driver pay can see delivery driver take home pay after mileage and estimated tax.",
    lastUpdated: updated,
  },
  {
    slug: "doordash-driver-net",
    title: "US DoorDash Driver Net Earnings After Gas and Self-Employment Tax",
    shortTitle: "DoorDash net pay",
    description: "Estimate DoorDash hourly pay after fuel or the IRS mileage deduction, and self-employment tax.",
    audience: "DoorDash drivers in the United States",
    category: "Driving",
    h1: "DoorDash Driver Net Pay Calculator After Gas and Tax for 2026",
    seoTitle: "DoorDash Driver Net Pay Calculator After Gas & Tax (2026)",
    metaDescription:
      "Estimate 2026 DoorDash hourly pay after gas costs or the IRS mileage deduction and self-employment tax. Free, instant browser calculation—no signup.",
    primaryKeyword: "DoorDash driver net pay calculator",
    secondaryKeywords: ["DoorDash earnings after gas", "Dasher hourly pay calculator", "DoorDash tax estimate"],
    lead: "This DoorDash driver net pay calculator estimates hourly earnings after gas or the IRS mileage deduction, then applies self-employment tax. Dashers comparing DoorDash earnings after gas with a mileage-based tax estimate can see both views on one page.",
    lastUpdated: updated,
  },
  {
    slug: "etsy-seller-profit",
    title: "Etsy Seller Profit Calculator",
    shortTitle: "Etsy profit",
    description: "Price one Etsy order after listing, transaction, country processing, and ad fees.",
    audience: "Etsy sellers",
    category: "Marketplaces and payments",
    h1: "Etsy Seller Profit Calculator After Fees for 2026",
    seoTitle: "Etsy Seller Profit Calculator After Fees (2026)",
    metaDescription:
      "Price one Etsy order after the listing fee, transaction fee, country payment processing, and Offsite Ads. Free, instant browser calculation—no signup.",
    primaryKeyword: "Etsy seller profit calculator",
    secondaryKeywords: ["Etsy fee calculator", "Etsy profit margin", "Etsy seller fees 2026"],
    lead: "This Etsy seller profit calculator prices one order after the listing fee, transaction fee, payment processing for the shop’s country, and Offsite Ads. Sellers checking an Etsy fee calculator against item cost and shipping can see the margin left on that sale.",
    lastUpdated: updated,
  },
  {
    slug: "etsy-digital-product-fees",
    title: "Etsy Digital Product Seller Fee and Profit Calculator",
    shortTitle: "Etsy digital fees",
    description: "Project monthly profit from digital downloads after Etsy fees and hosting cost.",
    audience: "Etsy printable and digital download sellers",
    category: "Marketplaces and payments",
    h1: "Etsy Digital Download Fee and Profit Calculator for 2026",
    seoTitle: "Etsy Digital Download Fee & Profit Calculator (2026)",
    metaDescription:
      "Project monthly profit from Etsy digital downloads after listing, transaction, processing, and hosting fees. Free, instant browser calculation—no signup.",
    primaryKeyword: "Etsy digital download fee calculator",
    secondaryKeywords: ["Etsy digital product profit", "Etsy printable seller fees", "digital download pricing"],
    lead: "This Etsy digital download fee calculator projects monthly profit after listing, transaction, and payment-processing fees, plus hosting cost. Sellers pricing printables can compare Etsy digital product profit across a few order volumes.",
    lastUpdated: updated,
  },
  {
    slug: "app-store-net-revenue",
    title: "App Store Net Revenue Calculator",
    shortTitle: "App Store net",
    description: "Estimate US App Store proceeds after Apple’s 15% or 30% commission.",
    audience: "iOS developers selling paid apps or in-app purchases",
    category: "Marketplaces and payments",
    h1: "App Store Net Revenue Calculator After 2026 Apple Commission",
    seoTitle: "App Store Net Revenue Calculator (2026 Commission)",
    metaDescription:
      "Estimate US App Store net proceeds after Apple’s 15% Small Business Program or 30% standard commission. Free, instant browser calculation—no signup.",
    primaryKeyword: "App Store net revenue calculator",
    secondaryKeywords: ["Apple commission calculator", "iOS app proceeds calculator", "App Store fee 15 percent"],
    lead: "This App Store net revenue calculator estimates US proceeds after Apple’s commission on the price you enter. Developers comparing the 15% Small Business rate with the 30% standard rate can see paid-app or in-app proceeds before tax.",
    lastUpdated: updated,
  },
  {
    slug: "stripe-vs-paypal-fees",
    title: "Stripe vs PayPal Merchant Fee Calculator",
    shortTitle: "Stripe vs PayPal",
    description: "Compare Stripe and PayPal fees on the same US order volume.",
    audience: "US merchants choosing a payment processor",
    category: "Marketplaces and payments",
    h1: "Stripe vs PayPal Fee Calculator for 2026 US Rates",
    seoTitle: "Stripe vs PayPal Fee Calculator (2026 US Rates)",
    metaDescription:
      "Compare Stripe and PayPal fees on the same US order amount and monthly card volume, domestic or international. Free, instant browser calculation—no signup.",
    primaryKeyword: "Stripe vs PayPal fee calculator",
    secondaryKeywords: ["payment processor fee comparison", "Stripe fee calculator", "PayPal merchant fees"],
    lead: "This Stripe vs PayPal fee calculator applies published US card and checkout rates to the same order amount and monthly volume. Merchants running a payment processor fee comparison can see which option leaves more on domestic or international cards.",
    lastUpdated: updated,
  },
  {
    slug: "saas-churn-mrr",
    title: "SaaS Churn and MRR Calculator",
    shortTitle: "SaaS churn & MRR",
    description: "Turn one month of revenue and customers into MRR, churn, and retention.",
    audience: "SaaS founders and operators",
    category: "Business",
    h1: "SaaS Churn and MRR Calculator",
    seoTitle: "SaaS Churn and MRR Calculator (2026)",
    metaDescription:
      "Turn one month of SaaS revenue and customers into ending MRR, customer churn, and net revenue retention. Free, instant browser calculation—no signup.",
    primaryKeyword: "SaaS churn and MRR calculator",
    secondaryKeywords: ["MRR calculator", "net revenue retention calculator", "customer churn rate"],
    lead: "This SaaS churn and MRR calculator turns starting revenue, new customers, and lost customers into ending MRR and retention. Founders tracking customer churn rate alongside net revenue retention can see the month’s bridge without a spreadsheet.",
    lastUpdated: updated,
  },
  {
    slug: "airbnb-roi",
    title: "Airbnb ROI Calculator",
    shortTitle: "Airbnb ROI",
    description: "Estimate cash flow, cap rate, and break-even occupancy for a US rental.",
    audience: "Short-term rental buyers and hosts",
    category: "Business",
    h1: "Airbnb ROI Calculator for 2026 Cash Flow and Cap Rate",
    seoTitle: "Airbnb ROI Calculator (2026 Cash Flow & Cap Rate)",
    metaDescription:
      "Estimate 2026 Airbnb cash flow, cap rate, cash-on-cash return, and break-even occupancy for a US rental. Free, instant browser calculation—no signup.",
    primaryKeyword: "Airbnb ROI calculator",
    secondaryKeywords: ["short term rental cash flow", "Airbnb cap rate calculator", "break even occupancy"],
    lead: "This Airbnb ROI calculator estimates cash flow after operating costs and the mortgage, plus cap rate and break-even occupancy. Hosts comparing short term rental cash flow with a purchase price can see whether the booking assumptions cover the debt.",
    lastUpdated: updated,
  },
  {
    slug: "openai-vs-claude-api-cost",
    title: "OpenAI vs Claude Token Cost Calculator",
    shortTitle: "OpenAI vs Claude cost",
    description: "Compare monthly OpenAI and Claude API cost from tokens and request volume.",
    audience: "Developers choosing an AI API",
    category: "Business",
    h1: "OpenAI vs Claude API Token Cost Calculator for 2026",
    seoTitle: "OpenAI vs Claude API Token Cost Calculator (2026)",
    metaDescription:
      "Compare monthly OpenAI and Claude API cost from request volume, input tokens, output tokens, and caching. Free, instant browser calculation—no signup.",
    primaryKeyword: "OpenAI vs Claude API token cost calculator",
    secondaryKeywords: ["Claude API pricing calculator", "OpenAI token cost", "LLM API cost comparison"],
    lead: "This OpenAI vs Claude API token cost calculator prices monthly usage from requests, input tokens, output tokens, and cached input. Developers running an LLM API cost comparison can see which model is cheaper at the published list rates.",
    lastUpdated: updated,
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

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://fieldledger.online").replace(/\/$/, "");
}
