export const etsyDigitalGuide = {
  explanation: [
    {
      heading: "Why a digital download needs its own fee page",
      paragraphs: [
        "A physical Etsy order has shipping, materials, and a label. A digital download has none of those, so the fee stack is the product. On a $40 handmade item, a $0.25 processing fee is a small slice. On an $8 printable, the same fixed fees take a much larger share of the price. Sellers who copy a physical-product calculator, leave shipping at zero, and stop there still miss the point: the useful question is what share of a cheap download Etsy keeps, and what that leaves across a month of sales.",
        "This page prices one US digital sale and then multiplies the profit by the number of sales you expect. It uses the same published US fees as a physical order, with shipping set to zero: a $0.20 listing fee, a 6.5% transaction fee on the item price, and payment processing of 3% plus $0.25. Sales tax, when you enter it, raises the processing fee and is not treated as your revenue. Offsite Ads are included only at the rate you type, and only when the sale was attributed to one of those ads.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Enter the download price. Use the slider if you want to see how the fee share changes as the price moves from a few dollars to a higher printable bundle. Enter sales tax if the buyer’s total includes it. Etsy collects and remits sales tax in many states. That tax is not income, but US payment processing is charged on the order total including tax, so a taxed $8 sale costs slightly more to process than an untaxed one.",
        "Enter sales per month if you want a monthly profit, not only a per-sale profit. Enter a cost allocated to one sale if the file was not free to make. A font license, a stock element, or an hour of design time can be divided by the number of sales you expect. Leave that cost at zero if you only want the fee math. Choose whether to count the $0.20 listing fee on this sale. Digital listings are often set up with multiple quantities, and Etsy charges $0.20 again when a multi-quantity listing renews after a sale. If your listing renews that way, leave the fee on.",
        "The result shows each fee, the fees as a percentage of the download price, the profit on one sale, and the monthly profit at the volume you entered. Move the price slider and watch the percentage. Fixed fees make low prices expensive. Raising an $4 file to $6 can improve the margin more than cutting a cost you do not have.",
      ],
    },
    {
      heading: "A worked $8 download",
      paragraphs: [
        "Take an $8 printable with $0.64 of sales tax, no Offsite Ad, a $0.20 listing renewal, and $0.40 of cost allocated to the sale. The transaction fee is 6.5% of $8, or $0.52. Processing is 3% of $8.64 plus $0.25, or $0.51. Fees total $1.23. That is about 15% of the $8 price before the allocated cost. Profit on the sale is $8.00 − $1.23 − $0.40 = $6.37. At 120 sales a month, monthly profit is about $764, before income tax and self-employment tax.",
        "Now drop the price to $3 and keep the same fixed fees. The transaction fee falls, but the $0.20 listing fee and the $0.25 processing fee do not. Fees can consume a third or more of a very cheap download, and an Offsite Ad at 15% can take another $0.45. A shop built on $3 files needs volume, a higher price, or both. The monthly figure on this page is the place to test that, because a sale that looks fine alone can still be a thin business after fees and tax.",
      ],
    },
    {
      heading: "What this page does not price",
      paragraphs: [
        "Etsy Ads that you buy yourself are a separate cost. Add them to the per-sale cost if you know the average ad spend per order. Currency conversion, a regulatory operating fee in some seller locations, and Etsy Plus are not in the default stack. The $0.20 renewal on each digital sale is the common multi-quantity reading of Etsy’s listing-fee rule. If your payment account shows a different renewal pattern, turn the listing fee off or change the allocated cost so the page matches your statement.",
        "Fee rates can change. The rates here follow Etsy’s published US schedule checked for this build: $0.20 to list or renew, 6.5% transaction, and 3% plus $0.25 processing. Confirm the current fee policy before you reprint a price list. Profit on the download is also not take-home pay. Use annual profit in the freelance self-employment tax estimator when you want a tax set-aside. A digital shop with no inventory can still owe self-employment tax once net earnings reach $400.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do digital downloads pay the same Etsy fees as physical items?",
      a: "The listing fee, 6.5% transaction fee, and US processing fee are the same. A digital sale usually has no shipping charge, so the transaction fee applies to the item price alone.",
    },
    {
      q: "Why does sales tax change my profit if the tax is not my money?",
      a: "The tax itself is not profit. US payment processing is charged on the total including sales tax, so the processing fee rises slightly when tax is collected.",
    },
    {
      q: "Should every digital sale include a $0.20 listing fee?",
      a: "Include it when the listing renews after the sale, which is common for multi-quantity digital listings. If a sale does not trigger a renewal, you can turn the fee off and still count the original listing cost across the month.",
    },
    {
      q: "Is a high margin on a download the same as a good business?",
      a: "No. A download can keep most of its price and still produce little monthly profit if sales are few. Use the monthly figure, then set aside tax on the year’s profit.",
    },
  ],
};

export const doordashGuide = {
  explanation: [
    {
      heading: "DoorDash pay, gas, and tax are three different numbers",
      paragraphs: [
        "A DoorDash weekly statement can show base pay, tips, and promotions, and still say nothing useful about what the week left after the car. Gas is a cash cost. The IRS standard mileage rate is a tax deduction. Self-employment tax is a third calculation, applied to profit after the deduction, not to the deposit. Mixing those three is how a driver can feel busy, see money arrive, and still owe tax in April with less cash than the app suggested.",
        "This page is for a US DoorDash driver. Enter base pay, tips, and peak pay or promotions separately so you can see how much of the total depends on tips. Enter miles in two buckets, because the 2026 business mileage rate is 72.5 cents from January 1 through June 30 and 76 cents from July 1 through December 31. Enter miles per gallon and the gas price you actually paid. The page then shows gas cost, cash profit, the mileage deduction, estimated self-employment tax and income tax, and cash per online hour after that tax.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Add base pay, tips, and promotions for the period you are measuring. A month and a year both work, as long as miles, gas, hours, and pay cover the same period. Split miles by date. Miles before July 1 use the lower 2026 rate. Miles on or after July 1 use 76 cents. Include the miles your log supports as business miles for deliveries, not every mile the car moved that day.",
        "Enter miles per gallon and the gas price per gallon. Gas cost equals miles divided by MPG, times the price. Use the sliders to test a worse MPG or a higher gas price without retyping the rest of the week. Other cash costs can include a phone share, insulated bags, parking, and tolls. Online hours should include waiting time if that is how you judge whether the shift was worth it. Active delivery time alone makes the hourly rate look better than the day felt.",
        "Cash profit is total pay minus gas and other cash costs. Tax profit is total pay minus the mileage deduction and other costs. The mileage rate already stands in for gas, insurance, repairs, and depreciation, so the tax side does not subtract gas a second time. The page estimates 2026 self-employment tax and federal income tax on that tax profit, plus an optional flat state rate, then subtracts the tax from cash profit. Quarterly set-aside is the estimated tax divided by four.",
      ],
    },
    {
      heading: "A worked year",
      paragraphs: [
        "The default year uses $18,000 of base pay, $14,000 of tips, and $2,200 of promotions, for $34,200 of pay. Miles are 7,000 in the first half and 8,000 in the second half. The mileage deduction is 7,000 × $0.725 plus 8,000 × $0.76, which is $11,155. At 28 miles per gallon and $3.40 a gallon, 15,000 miles use about 536 gallons and about $1,821 of gas. Other costs are $600. Cash profit is $34,200 − $1,821 − $600 = $31,779. Tax profit is $34,200 − $11,155 − $600 = $22,445.",
        "The tax estimate uses $22,445, which is lower than cash profit because the mileage deduction is larger than the gas bill. That is normal. The deduction reduces taxable profit. It does not refund the gas. At 1,200 online hours, cash profit before tax is about $26.48 an hour. After the estimated tax, the hourly figure falls. If gas rises to $4.50 or the car gets 20 miles per gallon, cash profit falls even though the mileage deduction stays the same. That is the test this page is built for: a gas spike hurts cash immediately, while the tax deduction follows the IRS rate, not the pump price.",
      ],
    },
    {
      heading: "Records and limits",
      paragraphs: [
        "Keep a mileage log with dates, miles, and the delivery purpose if you use the standard rate. You generally must choose the standard mileage rate in the first year the car is used for business if you want that method available later. This page uses the standard rate for the tax estimate and uses your MPG and gas price only for cash. It does not model actual-expense depreciation, a car payment, or insurance as separate tax deductions. If those cash costs are large, subtract them in other cash costs when you judge the job, and talk to a tax preparer before you switch deduction methods.",
        "DoorDash tax forms can report amounts that differ from deposits, and tips can be reported separately from base pay. Reconcile the annual summary before you file. The estimate leaves out credits, retirement contributions, and local taxes. Use it to decide whether a shift covers gas and to set money aside. Use the filed return for the actual bill.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why is gas subtracted for cash but not again for tax?",
      a: "Cash profit uses the gas you bought. The tax estimate uses the IRS mileage rate, which already includes fuel and most other vehicle costs. Subtracting both would understate taxable profit.",
    },
    {
      q: "Why are there two mileage rates in 2026?",
      a: "The IRS business rate was 72.5 cents through June 30, 2026, and 76 cents from July 1, 2026. Miles have to be split by date.",
    },
    {
      q: "Should online hours or active hours go in the hourly figure?",
      a: "Use online hours if you want the rate for the time you were available. Active hours ignore waiting and make the job look better than the shift.",
    },
    {
      q: "Does DoorDash withhold self-employment tax?",
      a: "Generally no. If you are paid as an independent contractor and net earnings reach $400, self-employment tax is usually your responsibility, along with income tax.",
    },
  ],
};

export const tokenGuide = {
  explanation: [
    {
      heading: "A token price is not a monthly bill",
      paragraphs: [
        "OpenAI and Anthropic publish prices per million tokens. A product bill depends on how many requests you send, how long the prompts are, how long the answers are, and whether repeated prompt text is billed at the cheaper cached-input rate. Comparing two model names without those volumes is how a team picks the cheaper list price and then gets a larger invoice, because the model that looks close on input tokens can be far apart on output tokens, or because one request crosses a long-context price tier.",
        "This calculator compares two models at a time. The list, checked on 19 December 2026, includes OpenAI’s standard short-context rates for GPT-6 Luna at $0.10 input and $0.50 output, GPT-6.1 Terra at $1 and $5, GPT-6.2 Sol at $2 and $10, and GPT-6.3 Astra at $8 and $40, all per million tokens. It includes Claude Haiku 5.5 at $0.10 and $0.50 for prompts up to 100,000 tokens, Claude Sonnet 5.5 at $2 and $10, and Claude Opus 5.5 at $4 and $20. Cached input uses each model’s published cache-read rate. The page does not include Batch, Fast, or Ultrafast modes, image tokens, or tool calls.",
      ],
    },
    {
      heading: "Step by step",
      paragraphs: [
        "Choose the two models you are actually deciding between. A fair comparison uses the same request count and the same token counts, even though two models can tokenize the same text differently. If you have measured token counts from each provider’s usage logs, run the calculator twice with each model’s own counts. The defaults are a planning case: 100,000 requests a month, 1,500 input tokens, and 400 output tokens.",
        "Enter input tokens per request and output tokens per request. Output is often the expensive side, because output rates are several times the input rates on these models. Enter the share of input tokens that will be cache reads. A system prompt that repeats on every request can move a large share of input into the cached rate. Leave the cache share at zero if you are not using prompt caching. Move the sliders to see the monthly cost change as volume or answer length changes.",
        "The result shows cost per request, cost per month, the difference between the two monthly bills, and the rates the page applied. If input tokens per request pass 272,000 on the OpenAI models listed here, the page switches to that model’s long-context standard rates. If a Claude Haiku 5.5 request passes 100,000 input tokens, the page switches to Haiku’s higher tier: $0.50 input and $2.50 output per million tokens. Sonnet 5.5 and Opus 5.5 on this page use one standard rate.",
      ],
    },
    {
      heading: "A worked comparison",
      paragraphs: [
        "Compare GPT-6.2 Sol with Claude Sonnet 5.5 at the default volume. Both list $2 per million input tokens and $10 per million output tokens, so with no caching the monthly bills match. One request costs 1,500 / 1,000,000 × $2 plus 400 / 1,000,000 × $10, which is $0.003 plus $0.004, or $0.007. At 100,000 requests, that is $700 a month on either model. The comparison becomes useful when the models differ, or when caching differs.",
        "Now compare GPT-6 Luna with Claude Haiku 5.5. Both list $0.10 input and $0.50 output below their thresholds, so the same default workload is 1,500 / 1,000,000 × $0.10 plus 400 / 1,000,000 × $0.50, or $0.00035 per request and $35 a month. Raise output to 2,000 tokens and the output side becomes $0.001 per request, almost three times the earlier request cost. That is why a support bot with long answers can cost more than a classifier with short answers, even on the cheapest model in the list. If 80% of the 1,500 input tokens are cache reads, the input charge falls because cache reads on these two models are $0.01 per million tokens.",
      ],
    },
    {
      heading: "What to check before you switch",
      paragraphs: [
        "List price is only one part of a model choice. A model that needs more tokens to finish the same task can cost more even when its rate is lower. Latency, tool use, context limits, and data-residency surcharges also change the bill. OpenAI’s pricing page says regional processing adds 10% for models released on or after 5 March 2026. Anthropic says US-only inference for Sonnet 5.5 is 1.1 times the standard input and output price. Batch processing can cut the token rate, and Fast mode raises it. None of those modes are applied unless you adjust the token counts or treat the result as a standard-rate baseline.",
        "Prices change. GPT-5 and several older OpenAI models were shut down on the API on 11 December 2026, and the replacement models are not priced the same as the models they replaced. Recheck the provider pricing page before you commit a budget. This calculator is a planning worksheet for the standard rates named above. It is not an invoice, and it does not call either API.",
      ],
    },
  ],
  faqs: [
    {
      q: "Why can two models with the same list price still produce different bills?",
      a: "They can use different numbers of tokens for the same task, and cache-read prices can differ. This page uses the token counts you enter. It does not measure how many tokens each model will spend.",
    },
    {
      q: "When does the long-context rate apply?",
      a: "For the OpenAI models on this page, long-context standard rates apply when a request has more than 272,000 input tokens. Claude Haiku 5.5 uses a higher tier above 100,000 input tokens.",
    },
    {
      q: "Does prompt caching always save money?",
      a: "Cache reads are cheaper than fresh input, but cache writes have their own price. This page applies only the cache-read rate to the share you mark as cached. It does not add cache-write charges.",
    },
    {
      q: "Are these the prices for ChatGPT or Claude.ai subscriptions?",
      a: "No. The calculator uses API list prices per million tokens. Consumer subscriptions are billed separately and are not a per-token API bill.",
    },
  ],
};
