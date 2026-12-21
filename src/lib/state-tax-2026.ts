type FilingStatus = "single" | "mfj" | "hoh" | "mfs";

export type StateBracket = { over: number; rate: number };

export type StateTaxRule = {
  code: string;
  name: string;
  kind: "none" | "wage" | "brackets";
  single: StateBracket[];
  joint: StateBracket[];
  deductionSingle: number;
  deductionJoint: number;
  exemptionSingle: number;
  exemptionJoint: number;
  creditSingle: number;
  creditJoint: number;
  utahCredit?: boolean;
};

function flat(rate: number, over = 0): StateBracket[] {
  return over > 0 ? [{ over: 0, rate: 0 }, { over, rate }] : [{ over: 0, rate }];
}

function rule(
  code: string,
  name: string,
  single: StateBracket[],
  joint: StateBracket[],
  extras: Partial<StateTaxRule> = {},
): StateTaxRule {
  return {
    code,
    name,
    kind: "brackets",
    single,
    joint,
    deductionSingle: 0,
    deductionJoint: 0,
    exemptionSingle: 0,
    exemptionJoint: 0,
    creditSingle: 0,
    creditJoint: 0,
    ...extras,
  };
}

const none = (code: string, name: string): StateTaxRule => ({
  code,
  name,
  kind: "none",
  single: [],
  joint: [],
  deductionSingle: 0,
  deductionJoint: 0,
  exemptionSingle: 0,
  exemptionJoint: 0,
  creditSingle: 0,
  creditJoint: 0,
});

export const STATE_TAX_2026: StateTaxRule[] = [
  rule("AL", "Alabama", [{ over: 0, rate: 0.02 }, { over: 500, rate: 0.04 }, { over: 3000, rate: 0.05 }], [{ over: 0, rate: 0.02 }, { over: 1000, rate: 0.04 }, { over: 6000, rate: 0.05 }], { deductionSingle: 3000, deductionJoint: 8500, exemptionSingle: 1500, exemptionJoint: 3000 }),
  none("AK", "Alaska"),
  rule("AZ", "Arizona", flat(0.025), flat(0.025), { deductionSingle: 8350, deductionJoint: 16700 }),
  rule("AR", "Arkansas", [{ over: 0, rate: 0.02 }, { over: 4600, rate: 0.039 }], [{ over: 0, rate: 0.02 }, { over: 4600, rate: 0.039 }], { deductionSingle: 2470, deductionJoint: 4940, creditSingle: 29, creditJoint: 58 }),
  rule("CA", "California", [
    { over: 0, rate: 0.01 }, { over: 11079, rate: 0.02 }, { over: 26264, rate: 0.04 }, { over: 41452, rate: 0.06 },
    { over: 57542, rate: 0.08 }, { over: 72724, rate: 0.093 }, { over: 371479, rate: 0.103 }, { over: 445771, rate: 0.113 },
    { over: 742953, rate: 0.123 }, { over: 1000000, rate: 0.133 },
  ], [
    { over: 0, rate: 0.01 }, { over: 22158, rate: 0.02 }, { over: 52528, rate: 0.04 }, { over: 82904, rate: 0.06 },
    { over: 115084, rate: 0.08 }, { over: 145448, rate: 0.093 }, { over: 742958, rate: 0.103 }, { over: 891542, rate: 0.113 },
    { over: 1000000, rate: 0.123 }, { over: 1485906, rate: 0.133 },
  ], { deductionSingle: 5540, deductionJoint: 11080, creditSingle: 153, creditJoint: 306 }),
  rule("CO", "Colorado", flat(0.044), flat(0.044), { deductionSingle: 16100, deductionJoint: 32200 }),
  rule("CT", "Connecticut", [
    { over: 0, rate: 0.02 }, { over: 10000, rate: 0.045 }, { over: 50000, rate: 0.055 }, { over: 100000, rate: 0.06 },
    { over: 200000, rate: 0.065 }, { over: 250000, rate: 0.069 }, { over: 500000, rate: 0.0699 },
  ], [
    { over: 0, rate: 0.02 }, { over: 20000, rate: 0.045 }, { over: 100000, rate: 0.055 }, { over: 200000, rate: 0.06 },
    { over: 400000, rate: 0.065 }, { over: 500000, rate: 0.069 }, { over: 1000000, rate: 0.0699 },
  ], { exemptionSingle: 15000, exemptionJoint: 24000 }),
  rule("DE", "Delaware", [
    { over: 0, rate: 0 }, { over: 2000, rate: 0.022 }, { over: 5000, rate: 0.039 }, { over: 10000, rate: 0.048 },
    { over: 20000, rate: 0.052 }, { over: 25000, rate: 0.0555 }, { over: 60000, rate: 0.066 },
  ], [
    { over: 0, rate: 0 }, { over: 2000, rate: 0.022 }, { over: 5000, rate: 0.039 }, { over: 10000, rate: 0.048 },
    { over: 20000, rate: 0.052 }, { over: 25000, rate: 0.0555 }, { over: 60000, rate: 0.066 },
  ], { deductionSingle: 3250, deductionJoint: 6500, creditSingle: 110, creditJoint: 220 }),
  none("FL", "Florida"),
  rule("GA", "Georgia", flat(0.0499), flat(0.0499), { deductionSingle: 15000, deductionJoint: 30000 }),
  rule("HI", "Hawaii", [
    { over: 0, rate: 0.014 }, { over: 9600, rate: 0.032 }, { over: 14400, rate: 0.055 }, { over: 19200, rate: 0.064 },
    { over: 24000, rate: 0.068 }, { over: 36000, rate: 0.072 }, { over: 48000, rate: 0.076 }, { over: 125000, rate: 0.079 },
    { over: 175000, rate: 0.0825 }, { over: 225000, rate: 0.09 }, { over: 275000, rate: 0.1 }, { over: 325000, rate: 0.11 },
  ], [
    { over: 0, rate: 0.014 }, { over: 19200, rate: 0.032 }, { over: 28800, rate: 0.055 }, { over: 38400, rate: 0.064 },
    { over: 48000, rate: 0.068 }, { over: 72000, rate: 0.072 }, { over: 96000, rate: 0.076 }, { over: 250000, rate: 0.079 },
    { over: 350000, rate: 0.0825 }, { over: 450000, rate: 0.09 }, { over: 550000, rate: 0.1 }, { over: 650000, rate: 0.11 },
  ], { deductionSingle: 4400, deductionJoint: 8800, exemptionSingle: 1144, exemptionJoint: 2288 }),
  rule("ID", "Idaho", flat(0.053, 4811), flat(0.053, 9622), { deductionSingle: 16100, deductionJoint: 32200 }),
  rule("IL", "Illinois", flat(0.0495), flat(0.0495), { exemptionSingle: 2925, exemptionJoint: 5850 }),
  rule("IN", "Indiana", flat(0.0295), flat(0.0295), { exemptionSingle: 1000, exemptionJoint: 2000 }),
  rule("IA", "Iowa", flat(0.038), flat(0.038), { deductionSingle: 16100, deductionJoint: 32200, creditSingle: 40, creditJoint: 80 }),
  rule("KS", "Kansas", [{ over: 0, rate: 0.052 }, { over: 23000, rate: 0.0558 }], [{ over: 0, rate: 0.052 }, { over: 46000, rate: 0.0558 }], { deductionSingle: 3605, deductionJoint: 8240, exemptionSingle: 9160, exemptionJoint: 18320 }),
  rule("KY", "Kentucky", flat(0.035), flat(0.035), { deductionSingle: 3360, deductionJoint: 3360 }),
  rule("LA", "Louisiana", flat(0.03), flat(0.03), { deductionSingle: 12875, deductionJoint: 25750 }),
  rule("ME", "Maine", [{ over: 0, rate: 0.058 }, { over: 27399, rate: 0.0675 }, { over: 64849, rate: 0.0715 }], [{ over: 0, rate: 0.058 }, { over: 54849, rate: 0.0675 }, { over: 129749, rate: 0.0715 }], { deductionSingle: 8350, deductionJoint: 16700, exemptionSingle: 5300, exemptionJoint: 10600 }),
  rule("MD", "Maryland", [
    { over: 0, rate: 0.02 }, { over: 1000, rate: 0.03 }, { over: 2000, rate: 0.04 }, { over: 3000, rate: 0.0475 },
    { over: 100000, rate: 0.05 }, { over: 125000, rate: 0.0525 }, { over: 150000, rate: 0.055 }, { over: 250000, rate: 0.0575 },
    { over: 500000, rate: 0.0625 }, { over: 1000000, rate: 0.065 },
  ], [
    { over: 0, rate: 0.02 }, { over: 1000, rate: 0.03 }, { over: 2000, rate: 0.04 }, { over: 3000, rate: 0.0475 },
    { over: 150000, rate: 0.05 }, { over: 175000, rate: 0.0525 }, { over: 225000, rate: 0.055 }, { over: 300000, rate: 0.0575 },
    { over: 600000, rate: 0.0625 }, { over: 1200000, rate: 0.065 },
  ], { deductionSingle: 3350, deductionJoint: 6700, exemptionSingle: 3200, exemptionJoint: 6400 }),
  rule("MA", "Massachusetts", [{ over: 0, rate: 0.05 }, { over: 1083150, rate: 0.09 }], [{ over: 0, rate: 0.05 }, { over: 1083150, rate: 0.09 }], { exemptionSingle: 4400, exemptionJoint: 8800 }),
  rule("MI", "Michigan", flat(0.0425), flat(0.0425), { exemptionSingle: 5900, exemptionJoint: 11800 }),
  rule("MN", "Minnesota", [
    { over: 0, rate: 0.0535 }, { over: 33310, rate: 0.068 }, { over: 109430, rate: 0.0785 }, { over: 203150, rate: 0.0985 },
  ], [
    { over: 0, rate: 0.0535 }, { over: 48700, rate: 0.068 }, { over: 193480, rate: 0.0785 }, { over: 337930, rate: 0.0985 },
  ], { deductionSingle: 15300, deductionJoint: 30600 }),
  rule("MS", "Mississippi", flat(0.04, 10000), flat(0.04, 10000), { deductionSingle: 2300, deductionJoint: 4600, exemptionSingle: 6000, exemptionJoint: 12000 }),
  rule("MO", "Missouri", [
    { over: 0, rate: 0 }, { over: 1348, rate: 0.02 }, { over: 2696, rate: 0.025 }, { over: 4044, rate: 0.03 },
    { over: 5392, rate: 0.035 }, { over: 6740, rate: 0.04 }, { over: 8088, rate: 0.045 }, { over: 9436, rate: 0.047 },
  ], [
    { over: 0, rate: 0 }, { over: 1348, rate: 0.02 }, { over: 2696, rate: 0.025 }, { over: 4044, rate: 0.03 },
    { over: 5392, rate: 0.035 }, { over: 6740, rate: 0.04 }, { over: 8088, rate: 0.045 }, { over: 9436, rate: 0.047 },
  ], { deductionSingle: 16100, deductionJoint: 32200 }),
  rule("MT", "Montana", [{ over: 0, rate: 0.047 }, { over: 47500, rate: 0.0565 }], [{ over: 0, rate: 0.047 }, { over: 95000, rate: 0.0565 }], { deductionSingle: 16100, deductionJoint: 32200 }),
  rule("NE", "Nebraska", [{ over: 0, rate: 0.0246 }, { over: 4130, rate: 0.0351 }, { over: 24760, rate: 0.0455 }], [{ over: 0, rate: 0.0246 }, { over: 8250, rate: 0.0351 }, { over: 49530, rate: 0.0455 }], { deductionSingle: 8850, deductionJoint: 17700, creditSingle: 176, creditJoint: 352 }),
  none("NV", "Nevada"),
  none("NH", "New Hampshire"),
  rule("NJ", "New Jersey", [
    { over: 0, rate: 0.014 }, { over: 20000, rate: 0.0175 }, { over: 35000, rate: 0.035 }, { over: 40000, rate: 0.05525 },
    { over: 75000, rate: 0.0637 }, { over: 500000, rate: 0.0897 }, { over: 1000000, rate: 0.1075 },
  ], [
    { over: 0, rate: 0.014 }, { over: 20000, rate: 0.0175 }, { over: 50000, rate: 0.0245 }, { over: 70000, rate: 0.035 },
    { over: 80000, rate: 0.05525 }, { over: 150000, rate: 0.0637 }, { over: 500000, rate: 0.0897 }, { over: 1000000, rate: 0.1075 },
  ], { exemptionSingle: 1000, exemptionJoint: 2000 }),
  rule("NM", "New Mexico", [
    { over: 0, rate: 0.015 }, { over: 5500, rate: 0.032 }, { over: 16500, rate: 0.043 }, { over: 33500, rate: 0.047 },
    { over: 66500, rate: 0.049 }, { over: 210000, rate: 0.059 },
  ], [
    { over: 0, rate: 0.015 }, { over: 8000, rate: 0.032 }, { over: 25000, rate: 0.043 }, { over: 50000, rate: 0.047 },
    { over: 100000, rate: 0.049 }, { over: 315000, rate: 0.059 },
  ], { deductionSingle: 16100, deductionJoint: 32200 }),
  rule("NY", "New York", [
    { over: 0, rate: 0.039 }, { over: 8500, rate: 0.044 }, { over: 11700, rate: 0.0515 }, { over: 13900, rate: 0.054 },
    { over: 80650, rate: 0.059 }, { over: 215400, rate: 0.0685 }, { over: 1077550, rate: 0.0965 }, { over: 5000000, rate: 0.103 },
    { over: 25000000, rate: 0.109 },
  ], [
    { over: 0, rate: 0.039 }, { over: 17150, rate: 0.044 }, { over: 23600, rate: 0.0515 }, { over: 27900, rate: 0.054 },
    { over: 161550, rate: 0.059 }, { over: 323200, rate: 0.0685 }, { over: 2155350, rate: 0.0965 }, { over: 5000000, rate: 0.103 },
    { over: 25000000, rate: 0.109 },
  ], { deductionSingle: 8000, deductionJoint: 16050 }),
  rule("NC", "North Carolina", flat(0.0399), flat(0.0399), { deductionSingle: 12750, deductionJoint: 25500 }),
  rule("ND", "North Dakota", [{ over: 0, rate: 0 }, { over: 48475, rate: 0.0195 }, { over: 244825, rate: 0.025 }], [{ over: 0, rate: 0 }, { over: 80975, rate: 0.0195 }, { over: 298075, rate: 0.025 }], { deductionSingle: 16100, deductionJoint: 32200 }),
  rule("OH", "Ohio", flat(0.0275, 26050), flat(0.0275, 26050), { exemptionSingle: 2400, exemptionJoint: 4800 }),
  rule("OK", "Oklahoma", [{ over: 0, rate: 0 }, { over: 3750, rate: 0.025 }, { over: 4900, rate: 0.035 }, { over: 7200, rate: 0.045 }], [{ over: 0, rate: 0 }, { over: 7500, rate: 0.025 }, { over: 9800, rate: 0.035 }, { over: 14400, rate: 0.045 }], { deductionSingle: 6350, deductionJoint: 12700, exemptionSingle: 1000, exemptionJoint: 2000 }),
  rule("OR", "Oregon", [{ over: 0, rate: 0.0475 }, { over: 4550, rate: 0.0675 }, { over: 11400, rate: 0.0875 }, { over: 125000, rate: 0.099 }], [{ over: 0, rate: 0.0475 }, { over: 9100, rate: 0.0675 }, { over: 22800, rate: 0.0875 }, { over: 250000, rate: 0.099 }], { deductionSingle: 2910, deductionJoint: 5820, creditSingle: 256, creditJoint: 512 }),
  rule("PA", "Pennsylvania", flat(0.0307), flat(0.0307)),
  rule("RI", "Rhode Island", [{ over: 0, rate: 0.0375 }, { over: 82050, rate: 0.0475 }, { over: 186450, rate: 0.0599 }], [{ over: 0, rate: 0.0375 }, { over: 82050, rate: 0.0475 }, { over: 186450, rate: 0.0599 }], { deductionSingle: 11200, deductionJoint: 22400, exemptionSingle: 5250, exemptionJoint: 10500 }),
  rule("SC", "South Carolina", [{ over: 0, rate: 0 }, { over: 3640, rate: 0.03 }, { over: 18230, rate: 0.06 }], [{ over: 0, rate: 0 }, { over: 3640, rate: 0.03 }, { over: 18230, rate: 0.06 }], { deductionSingle: 8350, deductionJoint: 16700 }),
  none("SD", "South Dakota"),
  none("TN", "Tennessee"),
  none("TX", "Texas"),
  rule("UT", "Utah", flat(0.0445), flat(0.0445), { utahCredit: true }),
  rule("VT", "Vermont", [{ over: 0, rate: 0.0335 }, { over: 49400, rate: 0.066 }, { over: 119700, rate: 0.076 }, { over: 249700, rate: 0.0875 }], [{ over: 0, rate: 0.0335 }, { over: 82500, rate: 0.066 }, { over: 199450, rate: 0.076 }, { over: 304000, rate: 0.0875 }], { deductionSingle: 7650, deductionJoint: 15300, exemptionSingle: 5300, exemptionJoint: 10600 }),
  rule("VA", "Virginia", [{ over: 0, rate: 0.02 }, { over: 3000, rate: 0.03 }, { over: 5000, rate: 0.05 }, { over: 17000, rate: 0.0575 }], [{ over: 0, rate: 0.02 }, { over: 3000, rate: 0.03 }, { over: 5000, rate: 0.05 }, { over: 17000, rate: 0.0575 }], { deductionSingle: 8750, deductionJoint: 17500, exemptionSingle: 930, exemptionJoint: 1860 }),
  { ...none("WA", "Washington"), kind: "wage" },
  rule("WV", "West Virginia", [{ over: 0, rate: 0.0222 }, { over: 10000, rate: 0.0296 }, { over: 25000, rate: 0.0333 }, { over: 40000, rate: 0.0444 }, { over: 60000, rate: 0.0482 }], [{ over: 0, rate: 0.0222 }, { over: 10000, rate: 0.0296 }, { over: 25000, rate: 0.0333 }, { over: 40000, rate: 0.0444 }, { over: 60000, rate: 0.0482 }], { exemptionSingle: 2000, exemptionJoint: 4000 }),
  rule("WI", "Wisconsin", [{ over: 0, rate: 0.035 }, { over: 15110, rate: 0.044 }, { over: 51950, rate: 0.053 }, { over: 332720, rate: 0.0765 }], [{ over: 0, rate: 0.035 }, { over: 20150, rate: 0.044 }, { over: 69260, rate: 0.053 }, { over: 443630, rate: 0.0765 }], { deductionSingle: 13960, deductionJoint: 25840, exemptionSingle: 700, exemptionJoint: 1400 }),
  none("WY", "Wyoming"),
  rule("DC", "District of Columbia", [
    { over: 0, rate: 0.04 }, { over: 10000, rate: 0.06 }, { over: 40000, rate: 0.065 }, { over: 60000, rate: 0.085 },
    { over: 250000, rate: 0.0925 }, { over: 500000, rate: 0.0975 }, { over: 1000000, rate: 0.1075 },
  ], [
    { over: 0, rate: 0.04 }, { over: 10000, rate: 0.06 }, { over: 40000, rate: 0.065 }, { over: 60000, rate: 0.085 },
    { over: 250000, rate: 0.0925 }, { over: 500000, rate: 0.0975 }, { over: 1000000, rate: 0.1075 },
  ], { deductionSingle: 16100, deductionJoint: 32200 }),
];

export const STATE_OPTIONS = [
  { value: "", label: "No state tax" },
  ...STATE_TAX_2026.map((state) => ({ value: state.code, label: state.name })),
  { value: "FLAT", label: "Flat rate I enter" },
];

function bracketTax(income: number, brackets: StateBracket[]): number {
  if (income <= 0 || brackets.length === 0) return 0;
  let tax = 0;
  for (let index = 0; index < brackets.length; index += 1) {
    const current = brackets[index];
    const next = brackets[index + 1];
    const ceiling = next ? next.over : Infinity;
    if (income <= current.over) break;
    const slice = Math.min(income, ceiling) - current.over;
    if (slice > 0) tax += slice * current.rate;
  }
  return tax;
}

export function stateIncomeTax(input: {
  stateCode?: string;
  filingStatus: FilingStatus;
  agi: number;
  federalStandardDeduction: number;
  flatRate?: number;
}): { tax: number; label: string } {
  const code = input.stateCode ?? "";
  if (!code) {
    const flatRate = Math.max(0, input.flatRate ?? 0);
    const tax = Math.round(flatRate * Math.max(0, input.agi - input.federalStandardDeduction) * 100) / 100;
    return { tax, label: flatRate > 0 ? "Flat state estimate" : "No state tax" };
  }
  if (code === "FLAT") {
    const flatRate = Math.max(0, input.flatRate ?? 0);
    return {
      tax: Math.round(flatRate * Math.max(0, input.agi - input.federalStandardDeduction) * 100) / 100,
      label: "Flat state estimate",
    };
  }
  const state = STATE_TAX_2026.find((item) => item.code === code);
  if (!state || state.kind === "none" || state.kind === "wage") {
    return { tax: 0, label: state ? `${state.name}: no tax on this wage or business income` : "No state tax" };
  }
  const joint = input.filingStatus === "mfj";
  const deduction = joint ? state.deductionJoint : state.deductionSingle;
  const exemption = joint ? state.exemptionJoint : state.exemptionSingle;
  const taxable = Math.max(0, input.agi - deduction - exemption);
  let tax = bracketTax(taxable, joint ? state.joint : state.single);
  const credit = joint ? state.creditJoint : state.creditSingle;
  tax -= credit;
  if (state.utahCredit) {
    tax -= 0.06 * input.federalStandardDeduction;
  }
  return {
    tax: Math.max(0, Math.round(tax * 100) / 100),
    label: `${state.name} income tax`,
  };
}
