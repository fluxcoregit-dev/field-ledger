import { CalculatorArticle, calculatorMetadata } from "@/components/calculator/CalculatorArticle";

export const metadata = calculatorMetadata("stripe-vs-paypal-fees");

export default function Page() {
  return <CalculatorArticle slug="stripe-vs-paypal-fees" />;
}
