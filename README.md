# FieldLedger

FieldLedger is a set of free US calculators for money questions that broad finance sites often leave too generic: freelance self-employment tax, SaaS churn and MRR, Airbnb ROI, 1099 versus W-2 offers, rideshare and DoorDash net pay, S corporation salary, freelance hourly rates, Etsy order and digital-download profit, and OpenAI versus Claude API token cost.

Each calculator page includes the tool, a step-by-step explanation, a worked example, and an FAQ. Results are estimates, not tax, legal, or investment advice.

## Run it locally

```bash
npm install
npm run dev
```

Open the address printed in the terminal.

## Scripts

- `npm run dev` — start the app
- `npm run build` — production build
- `npm test` — check calculator math
- `npm run lint` — lint

## Tax and fee figures

Tax pages use 2026 federal figures, including the $184,500 Social Security wage base, 2026 brackets and standard deductions, and the IRS mileage rates of 72.5 cents through June 30 and 76 cents from July 1. Etsy pages use the published US listing, transaction, and payment-processing fees. See the methodology page in the app for the formulas.
