import { CalculatorArticle, calculatorMetadata } from "@/components/calculator/CalculatorArticle";

export const metadata = calculatorMetadata("openai-vs-claude-api-cost");

export default function Page() {
  return <CalculatorArticle slug="openai-vs-claude-api-cost" />;
}
