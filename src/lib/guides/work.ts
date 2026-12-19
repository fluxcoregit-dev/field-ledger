export const offerGuide = {
  explanation: [
    {
      heading: "Why the higher 1099 number is often the smaller offer",
      paragraphs: [
        "A $120,000 contract and a $90,000 salary are not comparable until both become money you can keep. The salary usually has tax withheld. It also has employee Social Security and Medicare tax of 7.65% up to the wage base. Benefits often do not appear on the offer letter as cash. The contract usually has no withholding and no employer-paid half of FICA. It often has no paid time off. The worker also pays business costs. This calculator puts those pieces on one page for a US comparison.",
        "It is a decision aid for a single year. It does not value career risk or the chance the contract ends in month four. It does show whether the contract premium survives tax, expenses, and W-2 benefits.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Choose a filing status. The standard deduction and brackets change the income-tax side of both offers. Enter the W-2 salary and a dollar value for benefits you would lose. Include the employer share of health insurance and a retirement match. If you do not know the health premium, a placeholder is better than zero. The W-2 side subtracts employee FICA, federal income tax, and rough state tax. It then adds the benefit value back.",
        "On the contract side, enter expected 1099 pay and the expenses required to earn it. Profit is pay minus expenses. Self-employment tax follows the 2026 Schedule SE method. That method uses 92.35% of profit, 12.4% Social Security up to $184,500, and 2.9% Medicare. Half of that tax reduces income. The page also applies a simplified QBI deduction under the 2026 threshold. Contract take-home is profit minus estimated tax.",
        "The headline gap is contract take-home minus the W-2 package. A positive gap means the contract leaves more under these assumptions. A negative gap means the salary package is ahead. Change the benefit value and the expense line before you treat a close result as a decision.",
      ],
    },
    {
      heading: "A worked comparison",
      paragraphs: [
        "The defaults compare a $90,000 salary with $12,000 of benefits against $120,000 of contract pay and $6,000 of expenses. The filer is single, with a 5% rough state rate. The salary pays employee FICA and income tax, then gets the benefit value added. The contract turns $114,000 of profit into self-employment tax and income tax. The contractor pays both halves of Social Security and Medicare. The contract needs a clear premium just to match the salary’s cash tax treatment. Benefits widen the gap further.",
        "If the contract also means unpaid weeks, lower the contract pay to what you can actually bill. A $120,000 rate that assumes 50 paid weeks is not $120,000 if you expect eight unpaid weeks. Use the freelance hourly rate calculator if the contract is quoted by the hour.",
      ],
    },
    {
      heading: "What to check outside the math",
      paragraphs: [
        "Ask whether the role is correctly classified. A worker told when, where, and how to work may be an employee. A 1099 does not settle that question. Misclassification changes overtime, benefits, and who owes the employer share of tax. Also check state unemployment insurance and whether the contract reimburses expenses. This page assumes the contractor can deduct ordinary business expenses.",
        "The tax figures use 2026 federal brackets and the $184,500 Social Security wage base. They omit credits, itemizing, retirement contributions, and local income taxes. Use the result to negotiate. Use a filed return, or a tax professional, to settle the actual bill.",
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
      a: "Yes. The comparison adds the benefit value you enter. A salary with health insurance is not treated as equal to the same salary with none.",
    },
    {
      q: "Does the contractor get a QBI deduction?",
      a: "Often, if the work qualifies and taxable income is under the 2026 threshold. The page uses the simplified 20% calculation and skips it above the threshold.",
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
      heading: "Two apps and two 2026 mileage rates",
      paragraphs: [
        "A driver who runs two apps does not keep the fare the rider paid. Each platform keeps a service fee, and the fee rate can differ by app. The IRS mileage rate also changed in the middle of 2026. Miles from January 1 through June 30 use 72.5 cents. Miles from July 1 through December 31 use 76 cents. A year that mixes both halves needs both rates. This page compares the two apps after their fees, then splits the mileage deduction at that July change.",
        "Use this page when the question is which app, or which mix of apps, still pays after the platform fee and the mileage deduction. Use the DoorDash page when the question is fuel cost, active dash hours, and hourly pay after gas and self-employment tax. The standard mileage rate is a tax deduction. It is not cash the app pays back.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter gross fares for each app, including tips paid through that app. Enter each app’s platform service fee as a percent of those gross fares. If one app already reports only the net deposit, enter that deposit as the gross fare and set the fee to zero so the fee is not subtracted twice. Leave the second app at zero if you drove for only one platform.",
        "Split business miles into January through June and July through December. The page multiplies the first half by 72.5 cents and the second half by 76 cents. It also shows the extra deduction created by the 3.5 cent July increase. Other expenses can include a phone share, tolls, and parking. Do not enter fuel here if you are using the mileage deduction. Fuel belongs on the DoorDash page, where gas is a cash cost.",
        "Tax profit is net fares after platform fees, minus the mileage deduction, minus other expenses. The page estimates 2026 self-employment tax and federal income tax on that profit, and it can add a flat state rate. The headline is what remains after those fees, the mileage deduction’s tax effect, and estimated tax. Net per mile uses fares after platform fees divided by business miles.",
      ],
    },
    {
      heading: "A worked year",
      paragraphs: [
        "The defaults use $28,000 of gross fares on the first app with a 25% platform fee, and $14,000 on the second app with a 20% fee. The first fee is $7,000. The second fee is $2,800. Net after both fees is $32,200. Miles are 8,000 in the first half and 9,000 in the second half. The January through June deduction is 8,000 × $0.725 = $5,800. The July through December deduction is 9,000 × $0.76 = $6,840. The combined deduction is $12,640. The July increase adds 9,000 × $0.035 = $315 compared with using 72.5 cents for the whole year.",
        "Other expenses are $1,200. Tax profit is $32,200 − $12,640 − $1,200 = $18,360. Net after fees is about $1.89 per business mile before tax. After estimated tax, the hourly figure uses 1,400 hours. A higher fee on the busier app reduces net pay even if the miles stay the same. Moving miles into the second half raises the deduction without changing the fare.",
      ],
    },
    {
      heading: "Records the estimate depends on",
      paragraphs: [
        "Keep a mileage log with dates, because the 2026 rate depends on when the miles were driven. Keep each app’s annual summary so gross fares and service fees can be checked separately. This page assumes you use the standard mileage rate for the tax estimate. It does not decide whether you may still use that rate.",
        "Platform tax forms may report gross payments that differ from deposits. Reconcile those forms before you file. Use the estimate to compare apps and to plan a tax set-aside. Use the filed return for the actual bill.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why are there two 2026 mileage rates?",
      a: "The IRS set the business rate at 72.5 cents for January through June. It raised the rate to 76 cents starting July 1, 2026. Split miles by date.",
    },
    {
      q: "Should I enter gross fares or the deposit?",
      a: "Enter gross fares and the platform fee if the app shows both. If you only have the deposit after fees, enter that amount and set the fee to zero.",
    },
    {
      q: "Why is this page different from the DoorDash calculator?",
      a: "This page compares apps, platform fees, and the July mileage-rate change. The DoorDash page starts from base pay, tips, gallons, and active dash hours.",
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
        "Freelancers often divide a salary by 2,080 hours and call the result a rate. That math assumes every hour is paid. It ignores unpaid sales time, software, and self-employment tax. A usable hourly rate starts from the take-home you want. Add the costs of running the business. Gross that amount up for tax. Then divide by the hours you can actually bill.",
        "The result is a floor for quoting, not a market price. If clients will not pay the floor, the choices are a lower take-home, fewer expenses, or more billable hours. The page will not invent demand.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the annual take-home you want after tax and after business expenses. Enter annual expenses, including software, insurance, and equipment. Enter a combined tax set-aside that covers self-employment tax, federal income tax, and state tax. The preset buttons set 15%, 20%, 25%, or 30%. If you are unsure, run the self-employment tax estimator and use the effective rate it shows.",
        "Gross revenue needed equals take-home plus expenses, divided by one minus the tax rate. A 28% set-aside means you keep 72 cents of each revenue dollar. The gross has to be higher than the take-home. Then enter weeks worked, hours each week, and the billable share. Billable hours equal weeks times hours times that share. The hourly rate is gross revenue needed divided by billable hours. The day rate multiplies the hourly rate by eight.",
      ],
    },
    {
      heading: "A worked rate",
      paragraphs: [
        "Suppose you want $80,000 of take-home, expect $8,000 of expenses, and set aside 28% for tax. Revenue needed is ($80,000 + $8,000) / 0.72 = $122,222. If you work 46 weeks, 40 hours a week, and bill 60% of those hours, you have 1,104 billable hours. The hourly rate is about $110.71. An eight-hour billable day is about $886. A week with 24 billable hours needs about $2,657 of billings.",
        "If you had divided $80,000 by 2,080 hours, you would have quoted about $38 an hour. That quote misses expenses, tax, time off, and unbilled work. Raising the billable share from 60% to 75% lowers the required rate. That only helps if the extra billable hours are real. Sales calls and admin usually keep the share well below 100%.",
      ],
    },
    {
      heading: "How to use the rate in a quote",
      paragraphs: [
        "Project quotes should cover the hours you expect, including a revision round. A fixed fee that assumes 20 hours and takes 35 will quietly cut your rate. Check retainers against the weekly target. If a client wants a discount, lower the scope rather than the hourly floor.",
        "Revisit the rate when tax estimates, insurance, or utilization change. The tax percentage on this page is one blended rate. It will not match a progressive tax bill exactly. It is close enough to stop underpricing. Use the tax estimator when you want a dollar tax figure.",
        "Price last month’s work at the new rate and compare it with what you billed. If the new rate would have hit the goal and the old invoices did not, that gap is the underpricing. Keep a separate tax account for the set-aside. The rate you quote is not take-home pay. The hourly figure covers unpaid weeks, unbilled hours, business costs, and tax. That is why it is higher than a salary divided by 2,080.",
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
      a: "On this page, yes. If a day rate includes unpaid prep, raise it or count those hours as unbillable.",
    },
    {
      q: "Does this include profit beyond my take-home goal?",
      a: "No. The result is the rate required to hit the take-home goal after the expenses and tax rate you entered. Add a margin if the business should retain cash.",
    },
  ],
};

export const scorpGuide = {
  explanation: [
    {
      heading: "The S corporation question is mostly about payroll tax",
      paragraphs: [
        "A sole proprietor generally pays self-employment tax on business profit. An owner who elects S corporation status and works in the business generally must take a reasonable W-2 salary. Payroll tax applies to that salary. Profit left after the salary and employer payroll tax can often be distributed without another layer of self-employment tax. The possible savings are real, and they are easy to overstate. Payroll filings, a separate return, and state fees all cost money.",
        "This calculator compares one year of sole-proprietor self-employment tax with payroll tax on the salary you enter. It then subtracts an extra compliance cost. It does not decide whether an S election is allowed. It does not decide whether the salary is reasonable.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter business profit before owner pay. The sole-proprietor side computes 2026 self-employment tax on that profit. Enter the W-2 salary you would pay yourself. The page caps the salary at profit. A salary above profit is not a savings plan. Employee Social Security and Medicare come out of that salary. The corporation pays the matching employer share. Additional Medicare Tax can apply to the employee side above the filing-status threshold. Employer tax does not include that extra 0.9%.",
        "Enter the extra yearly cost of payroll, a separate business return, and state fees. Profit left after salary, employer payroll tax, and that cost is shown as a rough distribution. Estimated savings equal sole-proprietor self-employment tax minus payroll tax minus the compliance cost. Income tax is not the headline. Both structures generally still face income tax on the profit. This page isolates the payroll-tax difference.",
      ],
    },
    {
      heading: "A worked comparison",
      paragraphs: [
        "Take $140,000 of profit, a $70,000 salary, and $2,500 of extra compliance cost, for a single filer. Sole-proprietor self-employment tax uses 92.35% of profit, which is $129,290 of net earnings. Social Security and Medicare on that amount come to roughly $19,781, before any Additional Medicare Tax. Payroll tax on a $70,000 salary is 15.3% combined, or $10,710. The owner bears both halves. Subtracting payroll tax and the $2,500 cost leaves a planning difference of about $6,571.",
        "That difference shrinks if the reasonable salary is higher. It also shrinks if the state charges a franchise tax or payroll costs more than $2,500. It can disappear if profit is modest. It is the wrong comparison if the salary is set low only to avoid tax. Reasonable compensation depends on the work performed.",
      ],
    },
    {
      heading: "Costs and rules the savings figure ignores",
      paragraphs: [
        "An S corporation files Form 1120-S and issues a Schedule K-1. The owner needs payroll, even if the only employee is the owner. Some states tax S corporations or impose annual fees. Health insurance for a more-than-2% shareholder has its own reporting rules. Distributions generally need to respect stock basis. The QBI deduction generally excludes the W-2 salary. A higher salary can reduce QBI even while it increases payroll tax.",
        "Use this page to see whether the payroll-tax gap is large enough to justify a conversation with a CPA. Do not elect S status from the savings number alone. The 2026 wage base used here is $184,500. Run the comparison again with a higher salary and a higher compliance cost. If the savings disappear, the election is not paying for the extra administration. If the savings remain large, take those figures to a tax professional before you file Form 2553.",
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
      a: "Economically, yes. Withholding covers the employee half. The corporation pays the employer half out of business funds.",
    },
    {
      q: "Are distributions free of all tax?",
      a: "They are generally not subject to self-employment tax. They are still part of the owner’s income and can affect income tax and basis.",
    },
    {
      q: "When is an S election usually not worth the cost?",
      a: "When profit is low, when the salary would consume most of the profit, or when fees exceed the payroll-tax gap.",
    },
  ],
};

export const etsyGuide = {
  explanation: [
    {
      heading: "A sale price is not a profit",
      paragraphs: [
        "Etsy sellers often price from materials and a hoped-for margin, then see the fees later. For a US shop, most orders pay a $0.20 listing fee and a 6.5% transaction fee. Processing is 3% plus $0.25. The transaction fee applies to the item price plus shipping and gift wrap you charge. For US sellers it does not apply to sales tax. Payment processing applies to the total sale amount, including shipping and sales tax. Offsite Ads can add 15% or 12% when an order is attributed to one of those ads.",
        "This calculator prices one order. It subtracts those fees, materials, and the shipping label you actually buy. It shows the margin on the item price plus shipping charged. It does not estimate income tax. After you know the profit on a typical order, the freelance tax estimator can use annual profit.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the item price and the shipping you charge the buyer. Enter sales tax if you want the processing fee to include it. Etsy collects and remits sales tax in many states. That tax is not your revenue, but it can still sit in the processing-fee base. Enter the cost of goods and the label cost you pay. If this order came from an Offsite Ad, enter 15% or 12%. Otherwise leave the ads rate at zero. Include the $0.20 listing fee when the listing is new or renews because the item sold.",
        "The transaction fee is 6.5% of item price plus shipping charged. Processing is 3% of item, shipping, and sales tax, plus $0.25. Profit equals item price plus shipping charged, minus cost of goods, minus your shipping cost, minus fees. Sales tax collected is not treated as profit.",
      ],
    },
    {
      heading: "A worked order",
      paragraphs: [
        "The default order is a $40 item with $6 shipping charged and $3 of sales tax. Materials are $12, and the label is $5.50. The transaction fee is 6.5% of $46, or $2.99. Processing is 3% of $49 plus $0.25, or $1.72. Add the $0.20 listing fee and fees are $4.91 before any Offsite Ads. Revenue that belongs to you is $46. After materials, the label, and fees, profit is $46 − $12 − $5.50 − $4.91 = $23.59. The margin on the $46 is about 51%.",
        "If the same order had been attributed to Offsite Ads at 15%, another $6.90 would come out. Profit would fall to about $16.69. A shop that wins sales mainly through Offsite Ads cannot price as if those fees were rare. Free shipping still has a label cost. Build that cost into the item price.",
      ],
    },
    {
      heading: "Pricing habits that protect the margin",
      paragraphs: [
        "Check the fee stack on your lowest-priced item, not only on your best seller. The $0.20 listing fee and the $0.25 processing fee hit a $12 order harder than a $40 order. Listing renewals can add another $0.20 for each extra quantity sold. Currency conversion and Etsy Ads you buy yourself are not in the default stack. Add them if they apply to the order.",
        "Fee rates can change. This page uses Etsy’s published US fees checked for this calculator: $0.20 listing, 6.5% transaction, and 3% plus $0.25 processing. Confirm the current fee policy before you reprint a price list. Profit on the order is not take-home pay. Income tax and self-employment tax come later, on annual profit.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does the 6.5% transaction fee include sales tax for US sellers?",
      a: "No. For US sellers, the transaction fee applies to the item price plus shipping and gift wrap, not to sales tax. Payment processing does apply to the total including sales tax.",
    },
    {
      q: "Is the listing fee charged only when the item sells?",
      a: "The $0.20 listing fee is charged when you publish or renew a listing, whether or not it sells. A sold listing that auto-renews can create another listing fee.",
    },
    {
      q: "When should I enter an Offsite Ads rate?",
      a: "Only when the order is attributed to an Offsite Ad. The fee is not charged on every order.",
    },
    {
      q: "Does this calculator include income tax?",
      a: "No. It shows order profit after marketplace fees and direct costs. Use annual profit in the self-employment tax estimator for a tax set-aside.",
    },
  ],
};
