import { CalculatorArticle, calculatorMetadata } from "@/components/calculator/CalculatorArticle";

export const metadata = calculatorMetadata("app-store-net-revenue");

export default function Page() {
  return <CalculatorArticle slug="app-store-net-revenue" />;
}
