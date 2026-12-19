export const taxGuide = {
  explanation: [
    {
      heading: "What this estimator is for",
      paragraphs: [
        "A freelancer in the United States does not have an employer withholding Social Security, Medicare, or income tax from each invoice. The tax still exists. It is usually paid through quarterly estimated payments, then reconciled on Form 1040 with Schedule C and Schedule SE. This page estimates that bill for tax year 2026 so you can set money aside before a deadline, compare a raise in rates with the tax it creates, or see why a $80,000 year does not leave $80,000 in the bank.",
        "The calculator starts from Schedule C net profit: business income minus ordinary business expenses. Gross 1099 totals overstate the tax base. If you earned $96,000 and spent $16,000 on software, contractors, and a home-office deduction you are actually claiming, the profit that matters here is $80,000. Enter W-2 wages separately if you also hold a job. Those wages already paid Social Security tax, and they share one annual wage base with self-employment earnings.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "First choose a filing status. The 15.3% self-employment rate does not change with filing status, but the standard deduction, the income-tax brackets, and the Additional Medicare Tax threshold do. Single and married filing separately use a $16,100 standard deduction in 2026. Head of household uses $24,150. Married filing jointly uses $32,200.",
        "Second, enter net profit. The estimator multiplies that profit by 92.35%. That adjustment is how Schedule SE mirrors the fact that an employer’s share of FICA is not treated as the worker’s wages. If the result is under $400, self-employment tax is generally not due. At or above $400, Social Security tax is 12.4% of those net earnings, but only up to the 2026 wage base of $184,500, and only on the room left after W-2 Social Security wages. Medicare tax is 2.9% of net earnings with no wage-base cap.",
        "Third, the page adds the 0.9% Additional Medicare Tax when combined Medicare wages and self-employment earnings pass $200,000 for single or head of household, $250,000 for joint filers, or $125,000 for married filing separately. Half of the regular self-employment tax, not the extra 0.9%, is then subtracted in arriving at adjusted gross income.",
        "Fourth, federal income tax is figured on income after the standard deduction and, if you leave that option on, a simplified qualified business income deduction. For 2026 the ordinary QBI deduction is generally 20% of qualified business income, limited to 20% of taxable income before the deduction. The simple version on this page applies only when taxable income is at or below the 2026 threshold: $201,750 for most filers, $201,775 for married filing separately, and $403,500 for joint returns. Above that line, wage limits and specified-service rules can shrink or erase the deduction, so the calculator stops and tells you the result is limited.",
        "Fifth, an optional state rate is applied as a flat percentage of income after the standard deduction. That is a planning shortcut. Real state returns have their own brackets, deductions, and local taxes. Finally, withholding and estimated payments already made are subtracted. The remainder is the amount still to cover. Dividing that remainder by four is a simple quarterly figure. It is not the IRS safe-harbor test, which also looks at 90% of this year’s tax and 100% of last year’s tax, or 110% if last year’s adjusted gross income was high.",
      ],
    },
    {
      heading: "A worked 2026 example",
      paragraphs: [
        "Take a single freelance designer with $80,000 of Schedule C profit, no W-2 job, and no other income. Net earnings are $80,000 × 92.35% = $73,880. Social Security tax is 12.4% × $73,880 = $9,161.12. Medicare tax is 2.9% × $73,880 = $2,142.52. Self-employment tax is $11,303.64. The deductible half is $5,651.82.",
        "Adjusted gross income is $80,000 − $5,651.82 = $74,348.18. After the $16,100 standard deduction, taxable income before QBI is $58,248.18. That is under the $201,750 threshold, so a simplified QBI deduction can apply. Qualified business income here is profit minus the deductible half of self-employment tax, or $74,348.18. Twenty percent of that is $14,869.64, but the deduction cannot exceed 20% of taxable income before QBI, which is $11,649.64. Taxable income becomes $46,598.54. Federal income tax on that amount, using the 2026 single brackets, is $1,240 plus 12% of the income over $12,400, which is $5,343.82. Add self-employment tax and the federal total is about $16,647 before any state tax. Spread across four quarters, that is roughly $4,162 if nothing has been withheld.",
        "The same designer with a $90,000 W-2 job would not pay the 12.4% Social Security portion again on the freelance profit until combined earnings crossed $184,500. Medicare would still apply to the freelance net earnings. That interaction is why a side business on top of a high salary is not simply “15.3% plus your bracket.”",
      ],
    },
    {
      heading: "What the number leaves out",
      paragraphs: [
        "This is a federal planning estimate for a straightforward Schedule C business. It does not prepare Schedule SE, Form 1040-ES, or a state return. It does not model itemized deductions, tax credits, the self-employed health insurance deduction, SEP or solo 401(k) contributions, depreciation elections, the qualified business income wage limit, specified service businesses above the threshold, farm optional methods, or household employment. Quarterly due dates for 2026 estimated tax are generally April 15, June 15, September 15, and January 15, 2027, and a date can move when it falls on a weekend or holiday.",
        "Use the result to decide how much of each client payment to move into a tax account. Use a tax professional or IRS forms when you file. Figures follow IRS self-employment tax rules, the 2026 Form 1040-ES standard deductions, and the 2026 brackets and QBI thresholds in Revenue Procedure 2025-32.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is self-employment tax the same as income tax?",
      a: "No. Self-employment tax is the Social Security and Medicare tax on net earnings from self-employment. Income tax is a separate calculation on taxable income. Many freelancers owe both.",
    },
    {
      q: "Why is the tax figured on 92.35% of profit?",
      a: "Schedule SE uses 92.35% so the self-employed worker is treated more like an employee whose employer share of FICA is not included in wages. The effective regular rate below the wage base is 15.3% × 92.35%, or about 14.13% of net profit.",
    },
    {
      q: "Do I still owe self-employment tax if the standard deduction wipes out income tax?",
      a: "Often yes. Self-employment tax can apply once net earnings reach $400, even when taxable income is low.",
    },
    {
      q: "Does a W-2 job reduce self-employment tax?",
      a: "It can reduce the Social Security portion. W-2 Social Security wages count against the same $184,500 wage base in 2026. Medicare tax on self-employment earnings is not capped by that wage base.",
    },
    {
      q: "Are quarterly payments required?",
      a: "You generally need estimated payments if you expect to owe at least $1,000 after withholding and credits, and withholding will not cover the required share of this year’s tax or last year’s tax. The calculator shows a planning amount. It does not decide whether a penalty applies.",
    },
    {
      q: "Why did the QBI deduction show as limited?",
      a: "Above the 2026 taxable-income threshold, the deduction can depend on W-2 wages paid by the business, qualified property, and whether the work is a specified service. Those facts are not on this form, so the page does not invent a deduction.",
    },
  ],
};
