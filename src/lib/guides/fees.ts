export const appStoreGuide = {
  explanation: [
    {
      heading: "What App Store net revenue means",
      paragraphs: [
        "A paid app or in-app purchase does not deposit the customer price into your account. Apple keeps a commission, and the price used for that commission is the amount payable by the customer after taxes Apple collects and remits. The useful number is proceeds: what remains after the commission on the units you actually sold. This page estimates that US figure. It does not model refunds, chargebacks, currency conversion, or a payout schedule.",
        "For the United States storefront, Apple’s standard commission on paid apps and in-app purchases is 30%. Developers approved for the App Store Small Business Program pay 15% while they qualify. Auto-renewing subscriptions also use 15% after a subscriber has paid for more than one year in the same subscription group. The Small Business Program is aimed at developers whose proceeds, together with associated accounts, were no more than $1 million in the prior calendar year. If proceeds pass $1 million during the current year, the standard rate applies to later sales. Confirm eligibility in App Store Connect. This calculator does not decide whether you qualify.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the price Apple uses for the commission. If a customer pays $4.99 plus sales tax that Apple remits, the commission base is $4.99, not the tax-inclusive total. If you are unsure which figure appears on your payments report, use the customer price before tax and then compare the result with one settled month in App Store Connect.",
        "Enter the number of paid units. A download of a free app is not a paid unit. A subscription renewal is a paid unit at the renewal price. Choose 15% if you are in the Small Business Program, or if the sales are subscription renewals after the first paid year. Choose 30% for standard US commission. The result shows gross sales, Apple’s commission, net proceeds, net per sale, and the share of the price you keep.",
        "Move the price slider to see why a low price still loses the same percentage. Commission is a share of price, so a $0.99 unlock and a $49.99 unlock keep the same percentage. Fixed payment-processor fees do not apply here, because Apple is the merchant of record for these App Store sales. Your later costs, such as support or a contractor, are separate. If you need a tax set-aside on the proceeds, take the annual net into the freelance self-employment tax estimator.",
      ],
    },
    {
      heading: "A worked $4.99 unlock",
      paragraphs: [
        "Take a $4.99 in-app unlock, 500 paid units, and the 15% Small Business Program rate. Gross sales are 500 × $4.99 = $2,495.00. Commission on each sale is 15% of $4.99, which rounds to $0.75. Net per sale is $4.24. Across 500 sales, commission is $375.00 and net proceeds are $2,120.00. You keep about 85% of the commission base.",
        "The same 500 sales at the standard 30% rate leave less. Commission on each $4.99 sale is $1.50, net per sale is $3.49, and total proceeds are $1,745.00. The difference between the two rates on this example is $375. That gap is why the program election matters, and why a forecast that assumes 15% is wrong if the account is still on the standard rate.",
        "Change the price to $9.99 and keep 15%. Commission per sale rounds to $1.50, and net per sale is $8.49. The percentage kept stays the same. What changes is the dollar amount of each sale. Use the unit slider to test a launch month against a quieter month, then compare both with the proceeds line in your own report.",
      ],
    },
    {
      heading: "Rates this page does not use",
      paragraphs: [
        "European Union and China storefronts use different commission schedules. As of the Apple terms checked for this build, the EU App Store commission for Apple In-App Purchase is 26% standard and 15% for Small Business Program participants, with other rates for alternative payments and link-out offers. The China mainland storefront uses 25% standard and 12% for qualifying program sales. This page is a US calculator. Do not apply the US 30% rate to those storefronts.",
        "Google Play has its own service-fee schedule and is not part of this result. External payment links, reader apps, and alternative distribution can also change what Apple charges. Refunds reduce proceeds after the sale. Apple’s payments report is the record of what was paid. Use this page to plan a price and a unit target, then reconcile it with that report before you treat the net as cash you can spend.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is the App Store commission 15% or 30%?",
      a: "In the United States, the standard commission is 30%. Approved Small Business Program developers pay 15%, and auto-renewing subscriptions use 15% after the subscriber’s first paid year.",
    },
    {
      q: "Does Apple take commission on sales tax?",
      a: "Apple’s commission is calculated on the price payable by the customer net of taxes Apple collects and remits. Enter the pre-tax price unless your payments report uses a different base.",
    },
    {
      q: "Who qualifies for the 15% Small Business Program rate?",
      a: "Apple describes the program for developers, including associated accounts, with no more than $1 million in proceeds in the prior calendar year. Approval is Apple’s decision. Check App Store Connect.",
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
        "Stripe and PayPal both charge a percentage plus a fixed fee, but the published US rates are not the same, and PayPal’s rate depends on how the customer pays. A comparison that uses one blended number hides that. This page prices the same order amount and the same number of transactions on Stripe’s standard domestic card rate and on three PayPal US rates: PayPal Checkout, a card paid through PayPal Checkout, and a card paid through Expanded Checkout.",
        "The rates used here were checked against the providers’ US pricing pages for this build. Stripe’s standard price is 2.9% + $0.30 per successful domestic card transaction. An international card adds 1.5%, so this page uses 4.4% + $0.30 when you mark the sale as international. Stripe also lists 1% when currency conversion is required. That conversion fee is not added unless you treat the international toggle as a rough stand-in, so a cross-border sale that also converts currency can cost more than the international result shown here.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the order amount the customer pays, before you subtract fees. Enter how many transactions of that size you expect. A month of mixed order sizes is better checked as a few runs, because the fixed fee matters more on a $12 order than on a $200 order. Choose US domestic or international. International adds 1.5 percentage points to the Stripe card rate and to each PayPal rate on this page.",
        "PayPal Checkout, including guest checkout, is priced here at 3.49% + $0.49 for a domestic US commercial payment. A standard credit or debit card through PayPal Checkout is 2.99% + $0.49. Expanded Checkout card processing is 2.89% + $0.29, and that product leaves more of the checkout, refund, and chargeback work with you. Pay Later, QR codes, invoicing, and charity rates are different. If most of your buyers use a PayPal wallet, the Checkout row is the closer comparison. If most pay by card on your own checkout, compare Stripe with the card rows.",
        "The result shows gross sales, Stripe fees and net, each PayPal fee total, and the dollar gap between PayPal Checkout and Stripe. A positive gap means PayPal Checkout costs more on this volume. It does not say which checkout converts better. A processor that costs $90 more can still be the better choice if it completes more orders. Use the fee gap as one input, next to refunds, payout timing, and the payment methods your customers already use.",
      ],
    },
    {
      heading: "A worked $50 order, 200 times",
      paragraphs: [
        "Take a $50 domestic order and 200 transactions. Gross sales are $10,000. Stripe’s fee on one order is 2.9% of $50 plus $0.30, or $1.75. Across 200 orders, Stripe fees are $350.00 and Stripe net is $9,650.00.",
        "PayPal Checkout on the same order is 3.49% of $50 plus $0.49, or $2.24 after rounding to the cent. Across 200 orders, those fees are $448.00. That is $98.00 more than Stripe on this volume. A card through PayPal Checkout is 2.99% of $50 plus $0.49, or $1.99, and $398.00 across 200 orders. Expanded Checkout is 2.89% of $50 plus $0.29, or $1.74, and $348.00 across 200 orders, slightly under Stripe’s $350.00, before any chargeback-protection add-on.",
        "Now keep 200 orders and drop the amount to $15. The fixed fee becomes a larger share. Stripe’s fee is 2.9% of $15 plus $0.30, or $0.74. PayPal Checkout is 3.49% of $15 plus $0.49, or $1.01. The percentage gap is the same idea, but the fixed fees decide more of the result. Low-price shops should run the calculator at their real average order, not at a $50 example.",
      ],
    },
    {
      heading: "What the comparison leaves out",
      paragraphs: [
        "Neither published standard rate is a quote for every merchant. Volume discounts, nonprofit rates, micropayment rates, and custom Stripe pricing can change the bill. Disputes, instant payouts, currency conversion, and international fixed fees can add cost after the sale. PayPal’s international commercial payments add 1.50% on top of the domestic rate. This page applies that percentage and keeps the same fixed fee.",
        "The calculator also ignores sales tax handling, marketplace fees, and income tax on the profit. If you sell on Etsy, use the Etsy fee pages, because Etsy charges its own payment processing. If the net from Stripe or PayPal is business profit, the self-employment tax estimator is the next step. Recheck Stripe and PayPal fee pages before you change processors. Both companies update rates, and the date on the methodology page is the check used for this build.",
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
      a: "On the standard domestic rates used here, PayPal Checkout costs more than Stripe. Expanded Checkout card pricing can be close to Stripe. Your mix of wallets and cards decides the real bill.",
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
