import { AirbnbCalculator } from "@/components/calculators/airbnb-calculator";
import { DoorDashCalculator, EtsyDigitalCalculator, TokenCalculator } from "@/components/calculators/niche-calculators";
import { EtsyCalculator, OfferCalculator, RateCalculator, RideshareCalculator, ScorpCalculator } from "@/components/calculators/other-calculators";
import { SaasCalculator } from "@/components/calculators/saas-calculator";
import { TaxCalculator } from "@/components/calculators/tax-calculator";

export function CalculatorFor({ slug }: { slug: string }) {
  switch (slug) {
    case "freelance-self-employment-tax":
      return <TaxCalculator />;
    case "saas-churn-mrr":
      return <SaasCalculator />;
    case "airbnb-roi":
      return <AirbnbCalculator />;
    case "1099-vs-w2":
      return <OfferCalculator />;
    case "rideshare-driver-net":
      return <RideshareCalculator />;
    case "s-corp-salary-savings":
      return <ScorpCalculator />;
    case "freelance-hourly-rate":
      return <RateCalculator />;
    case "etsy-seller-profit":
      return <EtsyCalculator />;
    case "etsy-digital-product-fees":
      return <EtsyDigitalCalculator />;
    case "doordash-driver-net":
      return <DoorDashCalculator />;
    case "openai-claude-token-cost":
      return <TokenCalculator />;
    default:
      return null;
  }
}
