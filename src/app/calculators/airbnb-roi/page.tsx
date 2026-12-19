import { CalculatorArticle, calculatorMetadata } from "@/components/calculator/CalculatorArticle";

export const metadata = calculatorMetadata("airbnb-roi");

export default function Page() {
  return <CalculatorArticle slug="airbnb-roi" />;
}
