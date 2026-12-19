import { CalculatorArticle, calculatorMetadata } from "@/components/calculator/CalculatorArticle";

export const metadata = calculatorMetadata("s-corp-salary-savings");

export default function Page() {
  return <CalculatorArticle slug="s-corp-salary-savings" />;
}
