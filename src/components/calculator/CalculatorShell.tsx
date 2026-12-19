export function CalculatorShell({
  children,
  accent,
}: {
  children: React.ReactNode;
  accent: string;
}) {
  return (
    <div className="calculator-shell mt-8" style={{ borderTop: `3px solid ${accent}`, paddingTop: "0.75rem" }}>
      {children}
    </div>
  );
}

