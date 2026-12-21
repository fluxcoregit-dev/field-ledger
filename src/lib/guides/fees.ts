export const appStoreGuide = {
  explanation: [
    {
      heading: "What App Store net revenue means",
      paragraphs: [
        "A paid app or in-app purchase does not deposit the customer price into your account. Apple keeps a commission. The commission uses the price payable by the customer after taxes Apple remits. Proceeds are what remains after that commission. This page estimates that figure for the storefront you choose. It does not model refunds, chargebacks, or a payout schedule.",
        "For the United States storefront, the standard commission is 30%. Developers in the App Store Small Business Program pay 15% while they qualify. Auto-renewing subscriptions also use 15% after a subscriber has paid for more than one year. The program is aimed at developers with no more than $1 million in proceeds in the prior calendar year. Associated accounts count toward that line. If proceeds pass $1 million during the current year, the standard rate applies to later sales. Confirm eligibility in App Store Connect. This calculator does not decide whether you qualify.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the price Apple uses for the commission. If a customer pays $4.99 plus sales tax that Apple remits, the commission base is $4.99. If you are unsure, use the customer price before tax. Then compare the result with one settled month in App Store Connect.",
        "Enter the number of paid units. Choose the storefront, the sale path, and whether the Small Business Program applies. Enter prior-year proceeds if you want the page to drop the reduced rate once proceeds pass $1 million. A US link-out is shown with no Apple commission as of 21 December 2026. Apple’s proposed link-out rates are not approved. The result shows gross sales, the rate used, commission, net proceeds, and the share you keep.",
        "Move the price slider to see that a low price still loses the same percentage. Commission is a share of price. A $0.99 unlock and a $49.99 unlock keep the same percentage. Apple is the merchant of record for these sales, so card-processing fees are not added here. Support or contractor costs are separate. For a tax set-aside, take the annual net into the freelance self-employment tax estimator.",
      ],
    },
    {
      heading: "A worked $4.99 unlock",
      paragraphs: [
        "Take a $4.99 in-app unlock, 500 paid units, and the 15% Small Business Program rate. Gross sales are 500 × $4.99 = $2,495.00. Commission on each sale is 15% of $4.99, which rounds to $0.75. Net per sale is $4.24. Across 500 sales, commission is $375.00 and net proceeds are $2,120.00. You keep about 85% of the commission base.",
        "The same 500 sales at the standard 30% rate leave less. Commission on each $4.99 sale is $1.50. Net per sale is $3.49. Total proceeds are $1,745.00. The difference between the two rates on this example is $375. A forecast that assumes 15% is wrong if the account is still on the standard rate.",
        "Change the price to $9.99 and keep 15%. Commission per sale rounds to $1.50, and net per sale is $8.49. The percentage kept stays the same. The dollar amount of each sale changes. Use the unit slider to test a launch month against a quieter month.",
      ],
    },
    {
      heading: "Storefronts and paths this page prices",
      paragraphs: [
        "Choose the storefront before you read the net. The United States uses 30% standard and 15% for the Small Business Program. The European Union uses 26% or 15% for in-app purchase from 1 October 2026. Japan uses 21% or 10%, plus 5% Apple payment processing. China mainland uses 25% or 12% from 15 March 2026. A US link-out is shown at 0% Apple commission as of 21 December 2026, because Apple’s proposed rates are not approved.",
        "Google Play has its own service-fee schedule and is not part of this result. External payment links and alternative distribution can also change what Apple charges. Refunds reduce proceeds after the sale. Apple’s payments report is the record of what was paid. Use this page to plan a price and a unit target. Reconcile it with that report before you treat the net as cash you can spend.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is the App Store commission 15% or 30%?",
      a: "In the United States, the standard commission is 30%. Approved Small Business Program developers pay 15%. Subscriptions use 15% after the subscriber’s first paid year.",
    },
    {
      q: "Does Apple take commission on sales tax?",
      a: "Apple’s commission uses the price payable by the customer, net of taxes Apple remits. Enter the pre-tax price unless your payments report uses a different base.",
    },
    {
      q: "Who qualifies for the 15% Small Business Program rate?",
      a: "Apple describes the program for developers with no more than $1 million in proceeds in the prior calendar year. Associated accounts count. Approval is Apple’s decision.",
    },
    {
      q: "Does this calculator include Google Play?",
      a: "No. It estimates Apple App Store proceeds only. Google Play fees follow Google’s own schedule.",
    },
    {
      q: "Are refunds included?",
      a: "No. A refunded sale can reverse proceeds. Subtract refunds from your own report if you are forecasting cash.",
    },
  ],
};

export const processorGuide = {
  explanation: [
    {
      heading: "Why Stripe and PayPal fees need the same order",
      paragraphs: [
        "Stripe and PayPal both charge a percentage plus a fixed fee. The published US rates are not the same. PayPal’s rate also depends on how the customer pays. A blended number hides that. This page prices the same order and the same transaction count on Stripe and on three PayPal US rates. Those PayPal rates are Checkout, a card through PayPal Checkout, and a card through Expanded Checkout.",
        "The rates here were checked against the providers’ US pricing pages for this build. Stripe’s standard price is 2.9% + $0.30 per successful domestic card transaction. An international card adds 1.5%. Currency conversion adds Stripe’s 1% or about 3% on PayPal when you select it. You can edit the Stripe rate. The page also solves the charge needed to receive a target amount, and it marks the cheapest option.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the order amount the customer pays, before you subtract fees. Enter how many transactions of that size you expect. Check a few order sizes if your month is mixed. The fixed fee matters more on a $12 order than on a $200 order. Choose US domestic or international. International adds 1.5 percentage points to the Stripe card rate and to each PayPal rate on this page.",
        "PayPal Checkout, including guest checkout, is priced here at 3.49% + $0.49 for a domestic US commercial payment. A card through PayPal Checkout is 2.99% + $0.49. Expanded Checkout card processing is 2.89% + $0.29. That product leaves more of the refund and chargeback work with you. Pay Later, QR codes, and charity rates are different. If most buyers use a PayPal wallet, use the Checkout row. If most pay by card on your own checkout, compare Stripe with the card rows.",
        "The result shows gross sales, Stripe fees and net, and each PayPal fee total. It also shows the gap versus Stripe. A positive gap means PayPal Checkout costs more on this volume. It does not say which checkout converts better. A processor that costs $90 more can still win if it completes more orders. Use the fee gap next to refunds, payout timing, and the payment methods your customers already use.",
      ],
    },
    {
      heading: "A worked $50 order, 200 times",
      paragraphs: [
        "Take a $50 domestic order and 200 transactions. Gross sales are $10,000. Stripe’s fee on one order is 2.9% of $50 plus $0.30, or $1.75. Across 200 orders, Stripe fees are $350.00 and Stripe net is $9,650.00.",
        "PayPal Checkout on the same order is 3.49% of $50 plus $0.49, or $2.24 after rounding. Across 200 orders, those fees are $448.00. That is $98.00 more than Stripe on this volume. A card through PayPal Checkout is $1.99 per order and $398.00 across 200 orders. Expanded Checkout is $1.74 per order and $348.00 across 200 orders. That is slightly under Stripe’s $350.00, before any chargeback-protection add-on.",
        "Now keep 200 orders and drop the amount to $15. The fixed fee becomes a larger share. Stripe’s fee is 2.9% of $15 plus $0.30, or $0.74. PayPal Checkout is 3.49% of $15 plus $0.49, or $1.01. Low-price shops should run the calculator at their real average order, not at a $50 example.",
      ],
    },
    {
      heading: "What the comparison leaves out",
      paragraphs: [
        "Neither published standard rate is a quote for every merchant. Volume discounts, nonprofit rates, and custom Stripe pricing can change the bill. Disputes, instant payouts, and currency conversion can add cost after the sale. PayPal’s international commercial payments add 1.50% on top of the domestic rate. This page applies that percentage and keeps the same fixed fee.",
        "The calculator also ignores sales tax handling, marketplace fees, and income tax on the profit. If you sell on Etsy, use the Etsy fee pages. Etsy charges its own payment processing. If the net from Stripe or PayPal is business profit, use the self-employment tax estimator next. Recheck Stripe and PayPal fee pages before you change processors. Both companies update rates.",
      ],
    },
  ],
  faqs: [
    {
      q: "What Stripe rate does this calculator use?",
      a: "The standard US domestic card rate of 2.9% + $0.30. International cards use 4.4% + $0.30, which adds Stripe’s listed 1.5% international card fee.",
    },
    {
      q: "Why are there three PayPal results?",
      a: "PayPal Checkout, a card through PayPal Checkout, and Expanded Checkout use different published US rates. The fee depends on the product and the way the customer pays.",
    },
    {
      q: "Is PayPal always more expensive than Stripe?",
      a: "On these standard domestic rates, PayPal Checkout costs more than Stripe. Expanded Checkout card pricing can be close to Stripe. Your mix of wallets and cards decides the bill.",
    },
    {
      q: "Does the international option include currency conversion?",
      a: "It adds 1.5 percentage points. Stripe’s separate 1% currency-conversion fee is not included.",
    },
    {
      q: "Can I use this for Etsy or App Store sales?",
      a: "No. Those platforms collect payment and charge their own fees. Use the Etsy or App Store calculator for those sales.",
    },
  ],
};
