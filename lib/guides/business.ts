export const saasGuide = {
  explanation: [
    {
      heading: "Why one month of MRR is not the whole story",
      paragraphs: [
        "Monthly recurring revenue is the subscription revenue you expect to repeat, not cash collected from setup fees, usage overages you do not treat as recurring, or annual invoices dumped into one month. A SaaS churn and MRR calculator is useful when you can separate what you started the month with from what new customers added, what existing customers upgraded, what existing customers downgraded, and what left entirely. Mixing those movements into one “revenue” number hides whether the business is growing because the base is healthy or only because new sales are covering a leak.",
        "This calculator is built for that monthly bridge. Enter starting MRR, new MRR, expansion, contraction, and churned MRR. Add customer counts if you want logo churn and a simple lifetime value. The page then shows ending MRR, an ARR run rate, customer churn, revenue churn, gross revenue retention, and net revenue retention.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Start with MRR on the first day of the month, using one currency and one definition. If a $1,200 annual plan is treated as recurring, count $100 of MRR, not $1,200 in the month the invoice was paid. New MRR is revenue from customers who were not in the opening base. Expansion is upgrades, added seats, or higher usage from customers who were already there. Contraction is the opposite: downgrades and seat reductions from customers who stayed. Churned MRR is recurring revenue from customers who cancelled.",
        "Ending MRR equals starting MRR plus new MRR plus expansion, minus contraction and churned MRR. ARR on this page is ending MRR times 12. That is a run rate, not a forecast and not cash in the bank. Net new MRR is ending MRR minus starting MRR. A company can post positive net new MRR and still have a retention problem if new sales are doing all the work.",
        "Customer churn is customers lost divided by customers at the start. It ignores how much those customers paid. Revenue churn uses dollars. Gross revenue churn is churned MRR plus contraction, divided by starting MRR. Net revenue churn subtracts expansion before dividing. Net revenue retention is the opening cohort’s ending MRR divided by its starting MRR: starting MRR plus expansion, minus contraction and churn, divided by starting MRR. New customer revenue stays out of NRR. Gross revenue retention is 100% minus gross revenue churn, so it does not rise above 100% just because remaining customers upgraded.",
        "If you enter customer counts, average revenue per account is starting MRR divided by starting customers. A simple lifetime is 1 divided by monthly customer churn. Simple lifetime value is that lifetime times ARPA. It ignores gross margin, discounting, and expansion, so treat it as a rough comparison, not a valuation.",
      ],
    },
    {
      heading: "A worked month",
      paragraphs: [
        "Suppose a product starts the month with $10,000 of MRR and 100 customers. New customers add $2,000. Existing customers upgrade by $500 and downgrade by $200. Cancellations remove $800. Eight customers leave and 20 join. Ending MRR is $10,000 + $2,000 + $500 − $200 − $800 = $11,500. ARR is $138,000. Customer churn is 8%. Gross revenue churn is ($800 + $200) / $10,000 = 10%. Net revenue churn is ($1,000 − $500) / $10,000 = 5%. NRR is ($10,000 + $500 − $200 − $800) / $10,000 = 95%.",
        "That 95% NRR means the opening base shrank even though total MRR rose. The $2,000 of new MRR covered the leak. If this month repeats, the company is buying growth rather than compounding it. Annualizing 8% monthly customer churn is not 96%. Compounded, 1 − (1 − 0.08)^12 is about 63% of the opening customers gone over a year if none of the lost logos are replaced. That is why a monthly rate that looks small in a board slide can be severe.",
      ],
    },
    {
      heading: "How to use the result without fooling yourself",
      paragraphs: [
        "Use the same customer and revenue definitions every month. Do not count a failed payment as churn in one month and a pause in another. Do not put expansion from brand-new customers into the expansion line. If you sell both monthly and annual plans, convert annual plans to a monthly equivalent before you start. One unusual cancellation can swing a small company’s churn rate; look at several months before you change pricing or staffing.",
        "Investors often ask for NRR because it shows whether the installed base grows on its own. Operators should watch gross revenue churn too, because expansion can hide a product problem. This page does not connect to Stripe or your billing system. It is a worksheet for numbers you already trust.",
      ],
    },
  ],
  faqs: [
    {
      q: "Should annual plans be counted in the month they are paid?",
      a: "For MRR, no. Divide the annual contract by 12 and count that monthly amount, unless your own reporting policy says otherwise and you apply it consistently.",
    },
    {
      q: "Can net revenue churn be negative?",
      a: "Yes. If expansion from existing customers is larger than churn and contraction, net revenue churn is negative and NRR is above 100%. That is usually a good sign.",
    },
    {
      q: "Why is NRR different from ending MRR growth?",
      a: "NRR looks only at the customers you already had. Ending MRR also includes new customers. A company can grow MRR while NRR is below 100%.",
    },
    {
      q: "Is simple lifetime value the same as LTV used in fundraising?",
      a: "No. A fuller LTV uses gross margin, and sometimes expansion and a discount rate. The figure here is ARPA times 1 divided by monthly logo churn.",
    },
    {
      q: "Do free users belong in churn?",
      a: "Usually no. Churn and MRR retention are about paying customers. Track free-user activation separately.",
    },
  ],
};

export const airbnbGuide = {
  explanation: [
    {
      heading: "What an Airbnb ROI number should answer",
      paragraphs: [
        "A short-term rental can look profitable on a peak-season weekend and still lose money across a year. An Airbnb ROI calculator is useful when it forces the quiet costs into the same page as the nightly rate: host fees, cleaning turns, management, maintenance, supplies, property tax, insurance, utilities, the mortgage, and the cash you actually put in. This page models a US purchase. It does not pull live comparable listings, and it does not know whether your city allows the rental.",
        "The outputs are annual cash flow after debt, net operating income, cap rate, cash-on-cash return, and the occupancy needed to break even. Cap rate ignores financing. Cash-on-cash return depends on the loan and on the cash invested. Break-even occupancy tells you how full the calendar must be before cash flow reaches zero.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the purchase price, down payment, closing costs, and furnishing. Cash invested is the down payment plus closing costs plus furnishing. The loan is the rest of the price. The monthly mortgage uses the standard amortizing payment from the interest rate and term. Taxes and insurance are entered as annual amounts here, not as part of the loan payment, so you can see them.",
        "Revenue uses a full-year occupancy, not a holiday week. Booked nights equal 365 times occupancy. The number of stays equals booked nights divided by average stay length. Gross revenue is booked nights times the nightly rate, plus the cleaning fee charged on each stay. If you charge $120 to clean and pay $120 to clean, the fee is not profit. It only offsets the turn.",
        "Host fee defaults to 15.5%, the host-only fee many US hosts pay when the guest is not charged a separate service fee. If your listing still uses a split fee, change the rate. Management, maintenance, and supplies are percentages of gross revenue. Property tax, insurance, utilities, HOA dues, and other annual costs are subtracted to reach net operating income. Cash flow subtracts annual mortgage payments from NOI.",
        "Cap rate is NOI divided by purchase price. Cash-on-cash return is cash flow divided by cash invested. Break-even occupancy divides fixed annual costs, including the mortgage, by the contribution from one booked night, then by 365. The contribution per night is the nightly rate after percentage costs, plus the cleaning fee net of cleaning cost, spread across the average stay.",
      ],
    },
    {
      heading: "A worked purchase",
      paragraphs: [
        "The default example is a $400,000 property with 25% down, $8,000 of closing costs, and $25,000 of furnishing, so cash invested is $133,000. The loan is $300,000 at 7% for 30 years. At $220 a night and 55% occupancy, the calendar has about 201 booked nights. With three-night stays, that is about 67 turns. Gross revenue includes those cleaning fees. After a 15.5% host fee, 5% maintenance, 3% supplies, cleaning costs, tax, insurance, utilities, and other costs, NOI is what remains before the mortgage.",
        "If cash flow is negative, the property may still build equity through principal paydown, but the bank account is funding the gap. Compare break-even occupancy with a conservative local average. If you need 62% occupancy and the market you trust runs 54% outside peak months, the deal depends on a better rate, a lower price, a larger down payment, or costs you have not yet cut. A 20% miss on nightly rate or occupancy moves every later number.",
      ],
    },
    {
      heading: "Limits that change the decision",
      paragraphs: [
        "This model leaves out income tax, depreciation, cost segregation, lodging tax you collect and remit, furniture replacement after year one, vacancy between guests beyond the occupancy rate, and the chance a city bans or caps short-term rentals. It also assumes the interest rate and occupancy you typed. Lender DSCR tests can differ from the investor cash-flow view on this page. Appreciation is not included, because a return that only works if the house rises is a different bet from a rental that covers itself.",
        "Use local comps from listings with the same bedroom count, and use annual averages. Then check permits, HOA rules, insurance that actually covers short-term rental use, and a slower occupancy case before you treat the cash-on-cash figure as a forecast.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is cash-on-cash return the same as cap rate?",
      a: "No. Cap rate is NOI divided by price and ignores the loan. Cash-on-cash return is cash flow after the mortgage divided by the cash you invested.",
    },
    {
      q: "Why does the host fee default to 15.5%?",
      a: "Many US hosts now pay a host-only fee instead of the older split in which the host paid about 3% and the guest paid a service fee. If your payout statement shows a different rate, enter that rate.",
    },
    {
      q: "Should I use peak-season occupancy?",
      a: "No. A beach market that fills in July can average far less across the year. Break-even occupancy is only useful next to a full-year figure.",
    },
    {
      q: "Does a positive cash flow mean the purchase is a good investment?",
      a: "It means the typed assumptions cover the typed costs. It does not cover regulation, repairs, tax, or a weaker year. Change occupancy and nightly rate down before you decide.",
    },
    {
      q: "Are cleaning fees income?",
      a: "They are part of gross revenue if you collect them, and the cleaning cost is an expense. If the two match, they do not add profit.",
    },
  ],
};
