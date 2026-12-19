import { CalculatorTransition } from "@/components/calculator/CalculatorTransition";

export default function CalculatorsLayout({ children }: { children: React.ReactNode }) {
  return <CalculatorTransition>{children}</CalculatorTransition>;
}
