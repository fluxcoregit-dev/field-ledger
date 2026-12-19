import { CalculatorArticle, calculatorMetadata } from "@/components/calculator/CalculatorArticle";

export const metadata = calculatorMetadata("freelance-hourly-rate");

export default function Page() {
  return <CalculatorArticle slug="freelance-hourly-rate" />;
}
