import { CalculatorArticle, calculatorMetadata } from "@/components/calculator/CalculatorArticle";

export const metadata = calculatorMetadata("saas-churn-mrr");

export default function Page() {
  return <CalculatorArticle slug="saas-churn-mrr" />;
}
