export const saasGuide = {
  explanation: [
    {
      heading: "Why one month of MRR is not the whole story",
      paragraphs: [
        "Monthly recurring revenue is the subscription revenue you expect to repeat. It is not cash from setup fees. It is not an annual invoice dumped into one month. A useful churn check separates five movements. Start with what you had. Add new customers. Add upgrades. Subtract downgrades. Subtract customers who left. One blended revenue number hides a leak.",
        "This calculator is built for that monthly bridge. Enter starting MRR, new MRR, expansion, contraction, and churned MRR. Add customer counts if you want logo churn and a simple lifetime value. The page then shows ending MRR, ARR, customer churn, revenue churn, and retention.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Start with MRR on the first day of the month. Use one currency and one definition. If a $1,200 annual plan is recurring, count $100 of MRR. Do not count $1,200 in the month the invoice was paid. New MRR comes from customers who were not in the opening base. Expansion is upgrades or added seats from customers who were already there. Contraction is downgrades from customers who stayed. Churned MRR is recurring revenue from customers who cancelled.",
        "Ending MRR equals starting MRR plus new MRR plus expansion, minus contraction and churned MRR. ARR on this page is ending MRR times 12. That is a run rate, not cash in the bank. Net new MRR is ending MRR minus starting MRR. A company can post positive net new MRR and still have a retention problem.",
        "Customer churn is customers lost divided by customers at the start. It ignores how much those customers paid. Revenue churn uses dollars. Gross revenue churn is churned MRR plus contraction, divided by starting MRR. Net revenue churn subtracts expansion before dividing. Net revenue retention looks only at the opening cohort. New customer revenue stays out of NRR. Gross revenue retention is 100% minus gross revenue churn.",
        "If you enter customer counts, average revenue per account is starting MRR divided by starting customers. A simple lifetime is 1 divided by monthly customer churn. Lifetime value after margin multiplies that lifetime by ARPA and by gross margin. CAC payback divides acquisition cost by monthly gross profit. The page also places churn and NRR against simple bands.",
      ],
    },
    {
      heading: "A worked month",
      paragraphs: [
        "Suppose a product starts the month with $10,000 of MRR and 100 customers. New customers add $2,000. Existing customers upgrade by $500 and downgrade by $200. Cancellations remove $800. Eight customers leave and 20 join. Ending MRR is $10,000 + $2,000 + $500 − $200 − $800 = $11,500. ARR is $138,000. Customer churn is 8%. Gross revenue churn is 10%. Net revenue churn is 5%. NRR is 95%.",
        "That 95% NRR means the opening base shrank even though total MRR rose. The $2,000 of new MRR covered the leak. Annualizing 8% monthly customer churn is not 96%. Compounded, about 63% of the opening customers are gone over a year if none are replaced. A monthly rate that looks small can still be severe.",
      ],
    },
    {
      heading: "How to use the result without fooling yourself",
      paragraphs: [
        "Use the same customer and revenue definitions every month. Do not count a failed payment as churn in one month and a pause in another. Do not put expansion from brand-new customers into the expansion line. Convert annual plans to a monthly equivalent before you start. Look at several months before you change pricing or staffing.",
        "Investors often ask for NRR because it shows whether the installed base grows on its own. Operators should watch gross revenue churn too. Expansion can hide a product problem. This page does not connect to Stripe or your billing system. It is a worksheet for numbers you already trust.",
      ],
    },
  ],
  faqs: [
    {
      q: "Should annual plans be counted in the month they are paid?",
      a: "For MRR, no. Divide the annual contract by 12 and count that monthly amount. Apply the same rule every month.",
    },
    {
      q: "Can net revenue churn be negative?",
      a: "Yes. If expansion is larger than churn and contraction, net revenue churn is negative and NRR is above 100%.",
    },
    {
      q: "Why is NRR different from ending MRR growth?",
      a: "NRR looks only at the customers you already had. Ending MRR also includes new customers. MRR can grow while NRR is below 100%.",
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
        "A short-term rental can look profitable on a peak weekend and still lose money across a year. Put the quiet costs on the same page as the nightly rate. Include host fees, cleaning, management, maintenance, supplies, tax, insurance, utilities, and the mortgage. Include the cash you actually put in. This page models a US purchase. It does not pull live comparable listings. It does not know whether your city allows the rental.",
        "The outputs are annual cash flow after debt, net operating income, cap rate, and cash-on-cash return. The page also shows the occupancy needed to break even. Cap rate ignores financing. Cash-on-cash return depends on the loan and the cash invested. Break-even occupancy tells you how full the calendar must be before cash flow reaches zero.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the purchase price, down payment, closing costs, and furnishing. Cash invested is the down payment plus closing costs plus furnishing. The loan is the rest of the price. The monthly mortgage uses the standard amortizing payment. Taxes and insurance are annual amounts here, not part of the loan payment.",
        "Revenue uses a full-year occupancy, not a holiday week. Booked nights equal 365 times occupancy. Stays equal booked nights divided by average stay length. Gross revenue is booked nights times the nightly rate, plus the cleaning fee on each stay. If you charge $120 to clean and pay $120 to clean, the fee is not profit.",
        "Host fee defaults to 15.5%. That is the host-only fee many US hosts pay when the guest is not charged a separate service fee. Change the rate if your listing still uses a split fee. Management, maintenance, and supplies are percentages of gross revenue. Property tax, insurance, utilities, HOA dues, and other annual costs come out before net operating income. Cash flow subtracts annual mortgage payments from NOI.",
        "Cap rate is NOI divided by purchase price. Cash-on-cash return is cash flow divided by cash invested. Break-even occupancy uses fixed annual costs, including the mortgage. It divides those costs by the contribution from one booked night, then by 365.",
      ],
    },
    {
      heading: "A worked purchase",
      paragraphs: [
        "The default example is a $400,000 property with 25% down. Closing costs are $8,000 and furnishing is $25,000, so cash invested is $133,000. The loan is $300,000 at 7.15% for 30 years, the Freddie Mac average on 17 December 2026. At $220 a night and 55% occupancy, the calendar has about 201 booked nights. Peak nights can use a different rate and occupancy. Depreciation uses building basis divided by 27.5. The page does not look up nearby listings.",
        "If cash flow is negative, the property may still build equity through principal paydown. The bank account is still funding the gap. Compare break-even occupancy with a conservative local average. If you need 62% occupancy and the market runs 54%, the deal needs a better rate or a lower price. A 20% miss on nightly rate or occupancy moves every later number.",
      ],
    },
    {
      heading: "Limits that change the decision",
      paragraphs: [
        "This model shows depreciation and NOI after depreciation. It leaves out the income-tax rate on that amount, and lodging tax you collect and remit. It leaves out furniture replacement after year one. Nightly rate and occupancy are the numbers you type. Local comparable listings are not pulled in. Appreciation is not included.",
        "Use local comps with the same bedroom count, and use annual averages. Then check permits, HOA rules, and insurance that covers short-term rental use. Run a slower occupancy case before you treat cash-on-cash as a forecast.",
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
      a: "Many US hosts now pay a host-only fee. The older split had the host pay about 3%. If your payout statement shows a different rate, enter that rate.",
    },
    {
      q: "Should I use peak-season occupancy?",
      a: "No. A beach market that fills in July can average far less across the year. Break-even occupancy needs a full-year figure.",
    },
    {
      q: "Does a positive cash flow mean the purchase is a good investment?",
      a: "It means the typed assumptions cover the typed costs. It does not cover regulation, repairs, or a weaker year. Lower occupancy and nightly rate before you decide.",
    },
    {
      q: "Are cleaning fees income?",
      a: "They are part of gross revenue if you collect them. The cleaning cost is an expense. If the two match, they do not add profit.",
    },
  ],
};
