import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculateAirbnb } from "../src/lib/calculators/airbnb";
import { compareOffers, freelanceRate, rideshareNet, sCorpSavings, solveFreelanceRate } from "../src/lib/calculators/compare";
import { calculateEtsy } from "../src/lib/calculators/etsy";
import { appStoreNet, compareProcessors } from "../src/lib/calculators/fees";
import { doordashNet, etsyDigitalProfit, tokenCost } from "../src/lib/calculators/niche";
import { mileageDeduction } from "../src/lib/calculators/mileage";
import { calculateSaas } from "../src/lib/calculators/saas";
import { estimateFederalTax, incomeTax, selfEmploymentTax } from "../src/lib/tax-2026";
import { formatCurrencyInput, moneyPrecise, parseAmount, sanitizeAmountInput, wholeDollars } from "../src/lib/format";

describe("2026 self-employment tax", () => {
  it("matches the Schedule SE example for $80,000 of profit", () => {
    const se = selfEmploymentTax({ netProfit: 80_000, filingStatus: "single" });
    assert.equal(se.netEarnings, 73_880);
    assert.equal(se.socialSecurity, 9_161.12);
    assert.equal(se.medicare, 2_142.52);
    assert.equal(se.seTax, 11_303.64);
    assert.equal(se.deductibleHalf, 5_651.82);
  });

  it("does not charge SE tax below the $400 net-earnings floor", () => {
    const se = selfEmploymentTax({ netProfit: 400, filingStatus: "single" });
    assert.equal(se.seTaxApplies, false);
    assert.equal(se.seTax, 0);
  });

  it("reduces Social Security tax when W-2 wages already used the wage base", () => {
    const se = selfEmploymentTax({
      netProfit: 40_000,
      w2SocialSecurityWages: 184_500,
      filingStatus: "single",
    });
    assert.equal(se.socialSecurity, 0);
    assert.ok(se.medicare > 0);
  });
});

describe("2026 income tax", () => {
  it("uses the single brackets from Rev. Proc. 2025-32", () => {
    assert.equal(incomeTax(12_400, "single"), 1_240);
    assert.equal(incomeTax(50_400, "single"), 5_800);
  });
});

describe("freelance estimate", () => {
  it("builds a quarterly amount from remaining tax", () => {
    const result = estimateFederalTax({
      filingStatus: "single",
      netProfit: 80_000,
      applyQbi: true,
      materiallyParticipates: true,
    });
    assert.ok(result.se.seTax > 11_000);
    assert.ok(result.qbiDeduction > 0);
    assert.equal(result.se.seTax, 11_303.64);
    assert.equal(result.qbiDeduction, 11_649.64);
    assert.equal(result.totalTax, 16_647.46);
  });

  it("keeps a phased QBI deduction above the threshold and names the next due date", () => {
    const phased = estimateFederalTax({
      filingStatus: "single",
      netProfit: 250_000,
      applyQbi: true,
      materiallyParticipates: true,
      asOf: "2026-12-21",
    });
    assert.ok(phased.qbiDeduction > 0);
    assert.equal(phased.nextDueDate, "2027-01-15");
    assert.equal(phased.installmentsLeft, 1);
    const california = estimateFederalTax({
      filingStatus: "single",
      netProfit: 80_000,
      applyQbi: true,
      stateCode: "CA",
      asOf: "2026-12-21",
    });
    assert.ok(california.stateTax > 0);
  });
});

describe("SaaS metrics", () => {
  it("computes ending MRR, NRR, and customer churn", () => {
    const result = calculateSaas({
      startingMrr: 10_000,
      newMrr: 2_000,
      expansionMrr: 500,
      contractionMrr: 200,
      churnedMrr: 800,
      startingCustomers: 100,
      lostCustomers: 8,
      newCustomers: 20,
    });
    assert.equal(result.endingMrr, 11_500);
    assert.equal(result.nrr, 0.95);
    assert.equal(result.customerChurn, 0.08);
    assert.equal(result.endingCustomers, 112);
  });
});

describe("Airbnb ROI", () => {
  it("returns cash flow, cap rate, and break-even occupancy", () => {
    const result = calculateAirbnb({
      purchasePrice: 400_000,
      downPaymentPct: 0.25,
      closingCosts: 8_000,
      furnishing: 25_000,
      interestRate: 0.07,
      loanYears: 30,
      nightlyRate: 220,
      occupancy: 0.55,
      avgStayNights: 3,
      cleaningFeeCharged: 120,
      cleaningCost: 120,
      hostFeeRate: 0.155,
      managementRate: 0,
      maintenanceRate: 0.05,
      suppliesRate: 0.03,
      propertyTax: 4_800,
      insurance: 2_200,
      utilitiesMonthly: 350,
      hoaMonthly: 0,
      otherAnnual: 1_200,
    });
    assert.ok(result.grossRevenue > 40_000);
    assert.ok(result.monthlyMortgage > 1_500);
    assert.ok(result.breakEvenOccupancy !== null && result.breakEvenOccupancy > 0);
    assert.equal(result.cashInvested, 133_000);
  });
});

describe("other niche calculators", () => {
  it("prices an Etsy sale with US fees", () => {
    const result = calculateEtsy({
      itemPrice: 40,
      shippingCharged: 6,
      salesTax: 3,
      cogs: 12,
      shippingCost: 5.5,
      offsiteAdsRate: 0,
      includeListingFee: true,
    });
    assert.equal(result.transactionFee, 2.99);
    assert.ok(result.processingFee > 1);
    assert.ok(result.profit < 40);
    const capped = calculateEtsy({
      itemPrice: 800,
      shippingCharged: 40,
      salesTax: 0,
      cogs: 0,
      shippingCost: 0,
      offsiteAdsRate: 0.15,
      includeListingFee: false,
    });
    assert.equal(capped.offsiteAdsFee, 100);
    const japan = calculateEtsy({
      itemPrice: 40,
      shippingCharged: 6,
      salesTax: 3,
      cogs: 12,
      shippingCost: 5.5,
      offsiteAdsRate: 0,
      includeListingFee: true,
      shopId: "jp",
    });
    assert.equal(japan.processingFee, 3.24);
    const britain = calculateEtsy({
      itemPrice: 40,
      shippingCharged: 6,
      salesTax: 3,
      cogs: 12,
      shippingCost: 5.5,
      offsiteAdsRate: 0,
      includeListingFee: true,
      shopId: "gb",
      processingFixed: 0.27,
    });
    assert.equal(britain.processingFee, 2.23);
    assert.equal(britain.regulatoryFee, 0.22);
  });

  it("splits 2026 mileage across the July rate change", () => {
    assert.equal(mileageDeduction(100, 100), 148.5);
  });

  it("compares a W-2 offer with 1099 pay", () => {
    const result = compareOffers({
      filingStatus: "single",
      w2Salary: 90_000,
      w2Benefits: 12_000,
      contractorPay: 120_000,
      contractorExpenses: 6_000,
      stateRate: 0.05,
    });
    assert.ok(result.w2TakeHome > 0);
    assert.ok(result.contractorSeTax > 0);
    assert.ok(result.w2StateTax > 0);
    assert.ok(result.contractorIncomeTax > 0);
    assert.equal(
      Math.round(result.contractorProfit - result.contractorSeTax - result.contractorIncomeTax - result.contractorStateTax),
      Math.round(result.contractorTakeHome),
    );
  });

  it("compares two apps and splits the 2026 mileage rates", () => {
    const result = rideshareNet({
      filingStatus: "single",
      appOneGross: 28_000,
      appOneFeeRate: 0.25,
      appTwoGross: 14_000,
      appTwoFeeRate: 0.2,
      milesH1: 8_000,
      milesH2: 9_000,
      otherExpenses: 1_200,
      hours: 1_400,
      stateRate: 0.04,
    });
    assert.equal(result.appOneFee, 7_000);
    assert.equal(result.appTwoFee, 2_800);
    assert.equal(result.netAfterFees, 32_200);
    assert.equal(result.deductionH1, 5_800);
    assert.equal(result.deductionH2, 6_840);
    assert.equal(result.julyIncrease, 315);
    assert.ok(result.hourlyAfterTax !== null);
  });

  it("backs into a freelance hourly rate", () => {
    const result = freelanceRate({
      takeHomeGoal: 80_000,
      annualExpenses: 8_000,
      taxRate: 0.28,
      weeksWorked: 46,
      hoursPerWeek: 40,
      billableShare: 0.6,
    });
    assert.ok(result.hourly !== null && result.hourly > 80);
    const solved = solveFreelanceRate({
      filingStatus: "single",
      takeHomeGoal: 80_000,
      annualExpenses: 8_000,
      healthInsurance: 0,
      retirementContribution: 0,
      weeksWorked: 46,
      hoursPerWeek: 40,
      billableShare: 0.6,
    });
    assert.ok(solved.takeHome >= 79_990);
    assert.ok(solved.hourly !== null && solved.hourly > 80);
  });

  it("prices a digital Etsy download and a token comparison", () => {
    const digital = etsyDigitalProfit({
      price: 8,
      salesTax: 0.64,
      quantitySoldPerMonth: 120,
      hostingCostPerOrder: 0.4,
      offsiteAdsRate: 0,
      includeListingFee: true,
    });
    assert.equal(digital.transactionFee, 0.52);
    assert.ok(digital.profit > 6 && digital.profit < 7);
    const sol = tokenCost({
      modelId: "gpt-6.2-sol",
      requests: 100_000,
      inputTokens: 1500,
      outputTokens: 400,
      cachedShare: 0,
    });
    const sonnet = tokenCost({
      modelId: "claude-sonnet-5-5",
      requests: 100_000,
      inputTokens: 1500,
      outputTokens: 400,
      cachedShare: 0,
    });
    assert.equal(sol.monthly, sonnet.monthly);
    assert.ok(Math.abs(sol.perRequest - 0.007) < 0.0000001);
  });

  it("prices DoorDash fuel separately from the IRS mileage deduction", () => {
    const fuel = doordashNet({
      filingStatus: "single",
      basePay: 18_000,
      tips: 14_000,
      promotions: 2_200,
      activeHours: 1_200,
      miles: 15_000,
      gallons: 536,
      gasPrice: 3.4,
      deductionMethod: "fuel",
      mileageRate: 0.76,
      otherCosts: 600,
      stateRate: 0.04,
    });
    const mileage = doordashNet({
      filingStatus: "single",
      basePay: 18_000,
      tips: 14_000,
      promotions: 2_200,
      activeHours: 1_200,
      miles: 15_000,
      gallons: 536,
      gasPrice: 3.4,
      deductionMethod: "mileage",
      mileageRate: 0.76,
      otherCosts: 600,
      stateRate: 0.04,
    });
    assert.equal(fuel.gasCost, 1_822.4);
    assert.equal(fuel.vehicleDeduction, fuel.gasCost);
    assert.equal(mileage.mileage, 11_400);
    assert.ok(mileage.taxProfit < fuel.taxProfit);
    assert.ok(fuel.hourlyAfterTax !== null);
  });

  it("compares sole-prop SE tax with S-corp payroll tax", () => {
    const result = sCorpSavings({
      filingStatus: "single",
      netProfit: 140_000,
      reasonableSalary: 70_000,
      complianceCost: 2_500,
    });
    assert.ok(result.solePropSeTax > result.payrollTax);
  });

  it("prices App Store proceeds at the 15% rate", () => {
    const result = appStoreNet({ price: 4.99, commissionRate: 0.15, units: 500 });
    assert.equal(result.gross, 2495);
    assert.equal(result.commission, 375);
    assert.equal(result.net, 2120);
    assert.equal(result.netPerSale, 4.24);
  });

  it("compares Stripe and PayPal Checkout on 200 orders of $50", () => {
    const result = compareProcessors(50, 200, false);
    const checkout = result.paypal.find((item) => item.rate.id === "paypal-checkout");
    assert.equal(result.stripe.fees, 350);
    assert.equal(checkout?.fees, 448);
    const international = compareProcessors(50, 200, true, { stripePercent: 0.029, stripeFixed: 0.3 });
    assert.equal(international.stripe.fees, 500);
    const converted = compareProcessors(50, 200, false, { convertCurrency: true, stripePercent: 0.029, stripeFixed: 0.3 });
    assert.equal(converted.stripe.fees, 450);
  });
});

describe("amount parsing", () => {
  it("reads comma-formatted currency and treats blanks as zero", () => {
    assert.equal(parseAmount(""), 0);
    assert.equal(parseAmount("."), 0);
    assert.equal(parseAmount("120,000"), 120000);
    assert.equal(parseAmount("$6,885"), 6885);
    assert.equal(sanitizeAmountInput("$120,000.50"), "120000.50");
    assert.equal(formatCurrencyInput("120000"), "120,000");
    assert.equal(formatCurrencyInput(""), "");
    assert.equal(wholeDollars(6885.4), 6885);
  });

  it("keeps a per-request cost that is not a whole cent", () => {
    assert.equal(moneyPrecise(0.014), "$0.0140");
    assert.equal(moneyPrecise(0.007), "$0.0070");
    assert.equal(moneyPrecise(0.03), "$0.03");
    assert.equal(moneyPrecise(2.8), "$2.80");
  });
});
