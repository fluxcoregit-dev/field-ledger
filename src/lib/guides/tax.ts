export const taxGuide = {
  explanation: [
    {
      heading: "What this estimator is for",
      paragraphs: [
        "A US freelancer has no employer withholding tax from each invoice. The tax still exists. Most people pay it through quarterly estimates. They later reconcile it on Form 1040 with Schedule C and Schedule SE. This page estimates that 2026 bill. Use it to set money aside before a deadline. Use it to see why an $80,000 year does not leave $80,000 in the bank.",
        "The calculator starts from Schedule C net profit. That is business income minus ordinary business expenses. Gross 1099 totals overstate the tax base. Suppose you earned $96,000 and spent $16,000 on real business costs. The profit that matters here is $80,000. Enter W-2 wages separately if you also hold a job. Those wages already paid Social Security tax. They share one annual wage base with self-employment earnings.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "First choose a filing status. The 15.3% self-employment rate does not change with filing status. The standard deduction, income-tax brackets, and Additional Medicare Tax threshold do change. Single and married filing separately use a $16,100 standard deduction in 2026. Head of household uses $24,150. Married filing jointly uses $32,200.",
        "Second, enter net profit. The estimator multiplies that profit by 92.35%. Schedule SE uses that factor because the employer share of FICA is not treated as wages. If the result is under $400, self-employment tax is generally not due. At or above $400, Social Security tax is 12.4% of those net earnings. That Social Security piece stops at the 2026 wage base of $184,500. W-2 Social Security wages use up part of that base first. Medicare tax is 2.9% of net earnings. Medicare has no wage-base cap.",
        "Third, the page adds the 0.9% Additional Medicare Tax when earnings pass the threshold. The threshold is $200,000 for single or head of household. It is $250,000 for joint filers. It is $125,000 for married filing separately. Half of the regular self-employment tax then reduces adjusted gross income. The extra 0.9% is not part of that half.",
        "Fourth, the page figures federal income tax after the standard deduction. Leave the QBI option on if you want a simplified qualified business income deduction. For 2026 that deduction is generally 20% of qualified business income. It is also limited to 20% of taxable income before the deduction. This simple version applies only at or below the 2026 threshold. That line is $201,750 for most filers. It is $201,775 for married filing separately. It is $403,500 for joint returns. Above that line, the calculator marks the deduction as limited.",
        "Fifth, an optional state rate applies as a flat percentage after the standard deduction. That is a planning shortcut. Real state returns have their own brackets and deductions. The page then subtracts withholding and estimated payments already made. The remainder is the amount still to cover. Dividing that remainder by four is a simple quarterly figure. It is not the IRS safe-harbor test. That test also looks at 90% of this year’s tax. It looks at 100% of last year’s tax, or 110% if last year’s income was high.",
      ],
    },
    {
      heading: "A worked 2026 example",
      paragraphs: [
        "Suppose a freelance designer in Austin bills enough to leave $80,000 of Schedule C profit. She files single. She has no W-2 job and no other income. Net earnings are $80,000 × 92.35% = $73,880. Social Security tax is 12.4% × $73,880 = $9,161.12. Medicare tax is 2.9% × $73,880 = $2,142.52. Self-employment tax is $11,303.64. The deductible half is $5,651.82.",
        "Adjusted gross income is $80,000 − $5,651.82 = $74,348.18. After the $16,100 standard deduction, taxable income before QBI is $58,248.18. That is under the $201,750 threshold, so a simplified QBI deduction can apply. Qualified business income here is $74,348.18. Twenty percent of that is $14,869.64. The deduction cannot exceed 20% of taxable income before QBI, which is $11,649.64. Taxable income becomes $46,598.54. Federal income tax on that amount is $5,343.82 under the 2026 single brackets. Add self-employment tax and the federal total is about $16,647 before any state tax. Spread across four quarters, that is roughly $4,162 if nothing has been withheld.",
        "Give the same designer a $90,000 W-2 job. She would not pay the 12.4% Social Security portion again on the freelance profit until combined earnings crossed $184,500. Medicare would still apply to the freelance net earnings. A side business on top of a high salary is not simply 15.3% plus a tax bracket.",
      ],
    },
    {
      heading: "What the number leaves out",
      paragraphs: [
        "This is a federal planning estimate for a straightforward Schedule C business. It does not prepare Schedule SE, Form 1040-ES, or a state return. It does not model itemized deductions, tax credits, or health insurance deductions. It also skips SEP or solo 401(k) contributions, depreciation, and the QBI wage limit. Quarterly due dates for 2026 are generally April 15, June 15, September 15, and January 15, 2027. A date can move when it falls on a weekend or holiday.",
        "Use the result to decide how much of each client payment to move into a tax account. Use a tax professional or IRS forms when you file. Figures follow IRS self-employment tax rules. They also follow the 2026 Form 1040-ES standard deductions. Brackets and QBI thresholds come from Revenue Procedure 2025-32.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is self-employment tax the same as income tax?",
      a: "No. Self-employment tax covers Social Security and Medicare on net earnings. Income tax is a separate calculation on taxable income. Many freelancers owe both.",
    },
    {
      q: "Why is the tax figured on 92.35% of profit?",
      a: "Schedule SE uses 92.35% so the worker is treated more like an employee. The effective regular rate below the wage base is about 14.13% of net profit.",
    },
    {
      q: "Do I still owe self-employment tax if the standard deduction wipes out income tax?",
      a: "Often yes. Self-employment tax can apply once net earnings reach $400, even when taxable income is low.",
    },
    {
      q: "Does a W-2 job reduce self-employment tax?",
      a: "It can reduce the Social Security portion. W-2 wages count against the same $184,500 wage base in 2026. Medicare tax on self-employment earnings is not capped by that base.",
    },
    {
      q: "Are quarterly payments required?",
      a: "You generally need estimated payments if you expect to owe at least $1,000 after withholding and credits. The calculator shows a planning amount. It does not decide whether a penalty applies.",
    },
    {
      q: "Why did the QBI deduction show as limited?",
      a: "Above the 2026 threshold, the deduction can depend on wages, property, and the type of work. Those facts are not on this form, so the page does not invent a deduction.",
    },
  ],
};
