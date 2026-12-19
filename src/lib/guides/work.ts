export const offerGuide = {
  explanation: [
    {
      heading: "Why the higher 1099 number is often the smaller offer",
      paragraphs: [
        "A contract offer of $120,000 and a salary of $90,000 are not comparable until both are converted into money you can keep. The salary usually has income tax withheld, employee Social Security and Medicare tax of 7.65% up to the wage base, and benefits that do not appear on the offer letter as cash. The contract usually has no withholding, no employer-paid half of FICA, no paid time off, and business costs the worker now pays. This calculator puts those pieces on one page for a US comparison.",
        "It is a decision aid for a single year. It does not value career risk, unemployment insurance, or the chance the contract ends in month four. It does show whether the contract premium survives self-employment tax, a simplified 2026 federal estimate, a rough state rate, expenses, and the benefits attached to the W-2 job.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Choose a filing status, because the standard deduction and brackets change the income-tax side of both offers. Enter the W-2 salary and a dollar value for benefits you would lose: the employer share of health insurance, a retirement match, and similar items. If you do not know the health premium, a placeholder is better than treating benefits as zero. The W-2 side subtracts employee FICA, federal income tax after the standard deduction, and the rough state tax, then adds the benefit value back so the comparison is not cash-only.",
        "On the contract side, enter expected 1099 pay and the expenses required to earn it. Profit is pay minus expenses. Self-employment tax follows the 2026 Schedule SE method: 92.35% of profit, 12.4% Social Security up to $184,500, and 2.9% Medicare. Half of that tax reduces income. The page also applies a simplified QBI deduction when taxable income is under the 2026 threshold. Contract take-home is profit minus the estimated federal tax, self-employment tax, and rough state tax.",
        "The headline gap is contract take-home minus the W-2 package. A positive gap means the contract leaves more under these assumptions. A negative gap means the salary package is ahead even if the contract’s gross pay is higher. Change the benefit value and the expense line before you treat a close result as a decision.",
      ],
    },
    {
      heading: "A worked comparison",
      paragraphs: [
        "The defaults compare a $90,000 salary with $12,000 of benefits against $120,000 of contract pay and $6,000 of expenses, for a single filer with a 5% rough state rate. The salary pays employee FICA and income tax, then gets the benefit value added. The contract turns $114,000 of profit into self-employment tax of roughly the Schedule SE amount on that profit, plus income tax. Because the contractor pays both halves of Social Security and Medicare, the contract needs a clear premium just to match the salary’s cash tax treatment. Benefits widen the gap further.",
        "If the contract also means unpaid weeks, lower the contract pay to what you can actually bill. A $120,000 rate that assumes 50 paid weeks is not $120,000 if you expect eight unpaid weeks. Run the freelance hourly rate calculator if the contract is quoted by the hour rather than as an annual number.",
      ],
    },
    {
      heading: "What to check outside the math",
      paragraphs: [
        "Ask whether the role is correctly classified. A worker who is told when, where, and how to work may be an employee even if the payer issues a 1099. Misclassification changes overtime, benefits, and who owes the employer share of tax. Also check state unemployment, disability insurance, and whether the contract reimburses expenses. This page assumes the contractor can deduct ordinary business expenses and that the W-2 wages are ordinary employee wages.",
        "The tax figures use 2026 federal brackets and the $184,500 Social Security wage base. They omit credits, itemizing, retirement contributions, and local income taxes. Use the result to negotiate. Use a filed return, or advice from a tax professional, to settle the actual bill.",
      ],
    },
  ],
  faqs: [
    {
      q: "How much more should a 1099 offer pay than a W-2 salary?",
      a: "There is no single percentage. The contract has to cover the employer half of payroll tax, benefits, unpaid time, and expenses. This calculator shows the gap for the numbers you enter.",
    },
    {
      q: "Are benefits added to W-2 take-home?",
      a: "Yes. The comparison adds the benefit value you enter so a salary with health insurance is not treated as equal to the same salary with none.",
    },
    {
      q: "Does the contractor get a QBI deduction?",
      a: "Often, if the work qualifies and taxable income is under the 2026 threshold. The page uses the simplified 20% calculation and skips it when income is above the threshold.",
    },
    {
      q: "What if I have both a salary and contract income?",
      a: "Use the freelance self-employment tax estimator instead. W-2 wages can reduce the Social Security portion of self-employment tax.",
    },
  ],
};

export const rideshareGuide = {
  explanation: [
    {
      heading: "Cash in the account is not the same as taxable profit",
      paragraphs: [
        "A rideshare or delivery driver can deposit $42,000 and still have a much smaller profit after the car, and a different profit again for taxes. The IRS standard mileage rate is a deduction, not a reimbursement. In 2026 the business rate is 72.5 cents a mile from January 1 through June 30, and 76 cents a mile from July 1 through December 31. Those rates already stand in for fuel, insurance, repairs, and depreciation. If you deduct mileage, you generally do not also deduct those same vehicle costs.",
        "This calculator keeps two results apart. Cash profit is payouts minus the cash you actually spent on the vehicle and other business costs. Tax profit is payouts minus the mileage deduction, or minus actual vehicle costs if you choose that method, and minus other expenses. Tax is then estimated on the tax profit. Hourly figures use cash, because a mileage deduction does not put cash back in your pocket by itself.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the payouts the apps actually sent you for the year, including tips if they were paid to you. Split business miles into January through June and July through December so the midyear rate change is applied. Commuting from home to a first pickup can be treated differently from miles between trips; use the miles your mileage log supports as business miles.",
        "Enter actual cash vehicle costs even if you plan to use the standard mileage rate. Those costs drive cash profit and hourly pay. Other expenses can include a phone share, tolls, parking, supplies, and platform fees that were not already removed from the payout. If the app’s annual summary already shows net payouts after fees, do not subtract the same fees again.",
        "Choose standard mileage or actual vehicle costs for the tax deduction. The page estimates 2026 self-employment tax and federal income tax on the resulting profit, plus an optional flat state rate. It then subtracts that tax from cash profit. Quarterly set-aside is the estimated tax divided by four. Hourly cash before and after tax uses the hours you worked, including waiting time if that is how you count the job.",
      ],
    },
    {
      heading: "A worked year",
      paragraphs: [
        "The default year uses $42,000 of payouts, 8,000 business miles in the first half, 9,000 in the second half, $7,500 of cash vehicle costs, $1,200 of other expenses, and 1,400 hours. The mileage deduction is 8,000 × $0.725 plus 9,000 × $0.76, which is $12,640. Tax profit is $42,000 − $12,640 − $1,200 = $28,160. Cash profit is $42,000 − $7,500 − $1,200 = $33,300. The tax estimate uses $28,160, but the cash left after tax starts from $33,300. That difference is why a driver can owe less tax than the deposits suggest and still have a modest hourly rate.",
        "At 1,400 hours, $33,300 of cash profit is about $23.79 an hour before income tax. After the estimated tax, the hourly figure falls. If the same miles had been driven in a cheaper car, cash profit would rise even if the mileage deduction stayed the same. If the car is expensive to run, actual costs can exceed the mileage deduction, and the cash result will look worse than the tax result.",
      ],
    },
    {
      heading: "Records the estimate depends on",
      paragraphs: [
        "The IRS expects a mileage log with dates, miles, and business purpose if you use the standard rate. You generally must choose the standard rate in the first year the car is used for business if you want to use it later, and switching methods has rules. This page does not decide which method you are allowed to use. It also does not include depreciation schedules, loan interest as a separate actual-expense item, or the qualified business income wage limits.",
        "Platform tax forms may report gross payments that differ from deposits. Reconcile the annual summary before you file. The estimate is for planning a tax set-aside and for seeing whether the work pays an hourly rate you can live on.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why are there two 2026 mileage rates?",
      a: "The IRS set the business rate at 72.5 cents for January through June and raised it to 76 cents starting July 1, 2026. Miles have to be split by date.",
    },
    {
      q: "Can I deduct gas and also use the mileage rate?",
      a: "Generally no. The standard mileage rate already covers fuel and most other vehicle costs. Parking and tolls for business trips can still be deductible separately.",
    },
    {
      q: "Why is cash profit higher than tax profit in the example?",
      a: "The mileage deduction is larger than the cash vehicle costs entered. Taxable profit falls, but the cash spent on the car is the smaller number.",
    },
    {
      q: "Do I owe self-employment tax on app income?",
      a: "Usually yes, if you are an independent contractor and net earnings reach $400. The apps generally do not withhold it.",
    },
  ],
};

export const rateGuide = {
  explanation: [
    {
      heading: "A rate that only covers billable hours will miss the year",
      paragraphs: [
        "Freelancers often divide a salary by 2,080 hours and call the result a rate. That math assumes every hour is paid, no unpaid sales time, no software, and no self-employment tax. A usable hourly rate starts from the take-home you want, adds the costs of running the business, grosses that amount up for tax, and then divides by the hours you can actually bill. This calculator does that arithmetic in one place.",
        "The result is a floor for quoting, not a market price. If clients will not pay the floor, the choices are a lower take-home, fewer expenses, more billable hours, or a different offer. The page will not invent demand.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the annual take-home you want after tax and after business expenses. Enter annual expenses: software, insurance, equipment, subcontractors, and anything else the business must pay. Enter a combined tax set-aside percentage that covers self-employment tax, federal income tax, and state tax. If you are unsure, run the freelance self-employment tax estimator on a profit near your goal and use the effective rate it shows.",
        "Gross revenue needed equals take-home plus expenses, divided by one minus the tax rate. A 28% set-aside means you keep 72 cents of each revenue dollar after that rough tax, so the gross has to be higher than the take-home. Then enter weeks worked, hours available each week, and the share of those hours that are billable. Billable hours equal weeks times hours times that share. The hourly rate is gross revenue needed divided by billable hours. The day rate multiplies the hourly rate by eight. The weekly target multiplies the hourly rate by billable hours in a working week.",
      ],
    },
    {
      heading: "A worked rate",
      paragraphs: [
        "Suppose you want $80,000 of take-home, expect $8,000 of expenses, and set aside 28% for tax. Revenue needed is ($80,000 + $8,000) / 0.72 = $122,222. If you work 46 weeks, 40 hours a week, and bill 60% of those hours, you have 1,104 billable hours. The hourly rate is about $110.71. An eight-hour billable day is about $886. A week with 24 billable hours needs about $2,657 of billings.",
        "If you had divided $80,000 by 2,080 hours, you would have quoted about $38 an hour and missed expenses, tax, time off, and unbilled work. Raising the billable share from 60% to 75% lowers the required rate, but only if the extra billable hours are real. Sales calls, revisions you do not charge for, and admin usually keep the share well below 100%.",
      ],
    },
    {
      heading: "How to use the rate in a quote",
      paragraphs: [
        "Project quotes should cover the hours you expect, including a revision round, divided into the same economics. A fixed fee that assumes 20 hours and takes 35 will quietly cut your rate. Retainers should be checked against the weekly target. If a client wants a discount, lower the scope or the response time rather than the hourly floor, unless the work reduces your unbilled time.",
        "Revisit the rate when tax estimates, insurance, or utilization change. The tax percentage on this page is a single blended rate. It will not match a progressive tax bill exactly. It is close enough to stop underpricing, and the tax estimator is the better tool when you want a dollar tax figure.",
        "A practical check is to price last month’s work at the new rate and compare it with what you actually billed. If the new rate would have produced the take-home goal and the old invoices did not, the gap is the underpricing. If the new rate would have lost the work, look at billable share and expenses before you cut the rate. Unbilled revisions, slow payment, and software renewals are often cheaper to fix than a permanent discount. Keep a separate tax account for the set-aside percentage so the rate you quote is not spent as if it were take-home pay. When a client asks for your rate, you can explain that the hourly figure covers unpaid weeks, unbilled hours, business costs, and tax, which is why it is higher than a salary divided by 2,080.",
      ],
    },
  ],
  faqs: [
    {
      q: "Should the tax rate include self-employment tax?",
      a: "Yes. A freelancer’s set-aside has to cover self-employment tax and income tax. Income tax alone is too low.",
    },
    {
      q: "What billable share should I use?",
      a: "Use last year’s billed hours divided by hours worked, if you have the records. Many independent workers bill well under 70% of their working hours.",
    },
    {
      q: "Is the day rate just eight times the hourly rate?",
      a: "On this page, yes. If a day rate includes unpaid prep, either raise it or count those hours as unbillable when you set the billable share.",
    },
    {
      q: "Does this include profit beyond my take-home goal?",
      a: "No. The result is the rate required to hit the take-home goal after the expenses and tax rate you entered. Add a profit margin if you want the business to retain cash.",
    },
  ],
};

export const scorpGuide = {
  explanation: [
    {
      heading: "The S corporation question is mostly about payroll tax",
      paragraphs: [
        "A sole proprietor generally pays self-employment tax on business profit. An owner who elects S corporation status and works in the business generally must pay themselves a reasonable W-2 salary. Payroll tax applies to that salary. Profit left after the salary and employer payroll tax can often be distributed without another layer of self-employment tax. The possible savings are real, and they are also easy to overstate. Payroll filings, a separate return, state fees, and a salary the IRS would accept all cost money.",
        "This calculator compares one year of sole-proprietor self-employment tax with payroll tax on the salary you enter, then subtracts an extra compliance cost. It does not decide whether an S election is allowed, whether the salary is reasonable, or how the election changes the qualified business income deduction.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter business profit before owner pay. The sole-proprietor side computes 2026 self-employment tax on that profit, including Additional Medicare Tax if the profit is high enough. Enter the W-2 salary you would pay yourself. The page caps the salary at profit, because a salary above profit is not a savings plan. Employee Social Security and Medicare are withheld from that salary. The corporation pays the matching employer share. Additional Medicare Tax can apply to the employee side above the filing-status threshold. Employer tax does not include that extra 0.9%.",
        "Enter the extra yearly cost of payroll service, a separate business return, and state fees you would not pay as a sole proprietor. Profit left after salary, employer payroll tax, and that cost is shown as a rough distribution. Estimated savings equal sole-proprietor self-employment tax minus payroll tax on the salary minus the compliance cost. Income tax is not the headline, because both structures generally still face income tax on the profit. The difference this page isolates is the payroll-tax difference.",
      ],
    },
    {
      heading: "A worked comparison",
      paragraphs: [
        "Take $140,000 of profit, a $70,000 salary, and $2,500 of extra compliance cost, for a single filer. Sole-proprietor self-employment tax on $140,000 is figured on 92.35% of profit, which is $129,290 of net earnings. Social Security and Medicare on that amount come to roughly $19,781, before any Additional Medicare Tax. Payroll tax on a $70,000 salary is 15.3% combined, or $10,710, because the owner bears both the employee and employer halves. Subtracting payroll tax and the $2,500 cost from the sole-proprietor self-employment tax leaves a planning difference of about $6,571.",
        "That difference shrinks if the reasonable salary is higher, if the state charges a franchise or minimum tax, or if payroll filings cost more than $2,500. It can disappear if profit is modest. It can also be the wrong comparison if the salary is set low only to avoid tax. Reasonable compensation depends on the work performed, not on the tax result you want.",
      ],
    },
    {
      heading: "Costs and rules the savings figure ignores",
      paragraphs: [
        "An S corporation files Form 1120-S and issues a Schedule K-1. The owner needs payroll, even if the only employee is the owner. Some states tax S corporations or impose annual fees. Health insurance for a more-than-2% shareholder has its own reporting rules. Distributions generally need to respect stock basis. The QBI deduction for an S corporation owner is generally based on qualified business income that does not include the W-2 salary, so a higher salary can reduce QBI even while it increases payroll tax.",
        "Use this page to see whether the payroll-tax gap is large enough to justify a conversation with a CPA. Do not elect S status from the savings number alone. The 2026 wage base used here is $184,500, and the self-employment calculation follows Schedule SE. Run the comparison again with a higher salary and a higher compliance cost. If the savings disappear under those stricter assumptions, the election is not paying for the extra administration. If the savings remain large, take the salary figure, the state fee, and the QBI effect to a tax professional before you file Form 2553 or change payroll.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I pay myself a very small salary to maximize savings?",
      a: "No. An owner who works in the business generally must receive reasonable compensation. A salary set only to cut payroll tax is a common audit issue.",
    },
    {
      q: "Does the owner pay both halves of FICA?",
      a: "Economically, yes. The salary withholding covers the employee half, and the corporation pays the employer half out of business funds.",
    },
    {
      q: "Are distributions free of all tax?",
      a: "They are generally not subject to self-employment tax, but they are still part of the owner’s income and can affect income tax and basis.",
    },
    {
      q: "When is an S election usually not worth the cost?",
      a: "When profit is low, when the reasonable salary would consume most of the profit, or when state fees and payroll costs exceed the payroll-tax difference.",
    },
  ],
};

export const etsyGuide = {
  explanation: [
    {
      heading: "A sale price is not a profit",
      paragraphs: [
        "Etsy sellers often price from materials and a hoped-for margin, then discover the fees on the payment account. For a US shop, the published fees that hit most orders are a $0.20 listing fee, a 6.5% transaction fee, and payment processing of 3% plus $0.25. The transaction fee applies to the item price plus shipping and gift wrap you charge. For US sellers it does not apply to sales tax. Payment processing applies to the total sale amount, including shipping and sales tax. Offsite Ads can add 15% or 12% when an order is attributed to one of those ads.",
        "This calculator prices one order. It subtracts those fees, materials, and the shipping label you actually buy. It shows the margin on the item price plus shipping charged. It does not estimate income tax or self-employment tax. After you know the profit on a typical order, the freelance tax estimator can use annual profit.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the item price and the shipping you charge the buyer. Enter sales tax if you want the processing fee to include it. Etsy collects and remits sales tax in many states, and that tax is not your revenue, but it can still sit in the processing-fee base. Enter the cost of goods and the postage or label cost you pay. If this order came from an Offsite Ad, enter 15% or 12% according to your shop’s current Offsite Ads rate. Otherwise leave the ads rate at zero. Choose whether to include the $0.20 listing fee. Include it when the listing is new or renews because the item sold.",
        "The transaction fee is 6.5% of item price plus shipping charged. Processing is 3% of item, shipping, and sales tax, plus $0.25. Offsite Ads, when entered, apply to the item and shipping amount used here. Profit equals item price plus shipping charged, minus cost of goods, minus your shipping cost, minus fees. Sales tax collected is not treated as profit.",
      ],
    },
    {
      heading: "A worked order",
      paragraphs: [
        "The default order is a $40 item with $6 shipping charged, $3 of sales tax, $12 of materials, and a $5.50 label. The transaction fee is 6.5% of $46, or $2.99. Processing is 3% of $49 plus $0.25, or $1.72. Add the $0.20 listing fee and fees are $4.91 before any Offsite Ads. Revenue that belongs to you is $46. After materials, the label, and fees, profit is $46 − $12 − $5.50 − $4.91 = $23.59. The margin on the $46 is about 51%.",
        "If the same order had been attributed to Offsite Ads at 15%, another $6.90 would come out and profit would fall to about $16.69. A shop that wins sales mainly through Offsite Ads cannot price as if those fees were rare. A shop that offers free shipping has to build the label cost into the item price, because the transaction fee and processing fee still apply to whatever shipping amount is charged, and a zero shipping charge does not make the label free.",
      ],
    },
    {
      heading: "Pricing habits that protect the margin",
      paragraphs: [
        "Check the fee stack on your lowest-priced item, not only on your best seller. Fixed fees, the $0.20 listing fee and the $0.25 processing fee, take a larger share of a $12 order than of a $40 order. If you sell variations or multiple quantities, listing renewals can add another $0.20 for each extra quantity sold. Currency conversion, regulatory operating fees in some locations, and Etsy Ads you buy yourself are not in the default stack. Add them to cost of goods or to the ads rate if they apply to the order.",
        "Fee rates can change. The rates on this page follow Etsy’s published US fee pages as checked for this calculator: $0.20 listing, 6.5% transaction, and 3% plus $0.25 processing. Confirm the current fee policy before you reprint a price list. Profit on the order is also not take-home pay. Income tax and self-employment tax come later, on annual profit after expenses.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does the 6.5% transaction fee include sales tax for US sellers?",
      a: "No. For sellers in the United States, the transaction fee applies to the item price plus shipping and gift wrap, not to sales tax. Payment processing does apply to the total including sales tax.",
    },
    {
      q: "Is the listing fee charged only when the item sells?",
      a: "The $0.20 listing fee is charged when you publish or renew a listing, whether or not it sells. A sold listing that auto-renews can create another listing fee.",
    },
    {
      q: "When should I enter an Offsite Ads rate?",
      a: "Only when the order is attributed to an Offsite Ad. The fee is not charged on every order. Shops under the sales threshold Etsy publishes generally pay the higher Offsite Ads rate.",
    },
    {
      q: "Does this calculator include income tax?",
      a: "No. It shows order profit after marketplace fees and direct costs. Use annual profit in the self-employment tax estimator for a tax set-aside.",
    },
  ],
};
