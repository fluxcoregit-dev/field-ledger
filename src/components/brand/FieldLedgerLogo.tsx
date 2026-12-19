type MarkVariant = "dark" | "light";

const markPalette = {
  dark: {
    tile: "#0B281E",
    border: "#164E3B",
    bar: "#FAF9F6",
  },
  light: {
    tile: "#FAF9F6",
    border: "#D6D3D1",
    bar: "#0B281E",
  },
} as const;

export function FieldLedgerMark({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: MarkVariant;
}) {
  const palette = markPalette[variant];

  return (
    <svg
      viewBox="0 0 36 36"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="36" height="36" rx="9" fill={palette.tile} />
      <rect
        x="0.5"
        y="0.5"
        width="35"
        height="35"
        rx="8.5"
        fill="none"
        stroke={palette.border}
        strokeOpacity="0.8"
      />
      <rect x="9.5" y="8" width="17" height="4" rx="2" fill={palette.bar} />
      <rect x="9.5" y="15" width="12.5" height="4" rx="2" fill={palette.bar} fillOpacity="0.9" />
      <rect
        x="9.5"
        y="22"
        width="7.5"
        height="4"
        rx="2"
        fill="#34D399"
        className="brand-accent transition-all duration-200"
      />
      <circle cx="24.5" cy="24" r="2" fill="#34D399" fillOpacity="0.45" />
    </svg>
  );
}

export function FieldLedgerLogo({
  className,
  variant = "dark",
  showAxiom = false,
}: {
  className?: string;
  variant?: MarkVariant;
  showAxiom?: boolean;
}) {
  const wordmark = variant === "light" ? "text-white" : "text-stone-900";
  const tag = variant === "light" ? "text-stone-400" : "text-stone-500";

  return (
    <span className={`brand-lockup group inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <FieldLedgerMark variant={variant} className="size-8 shrink-0" />
      <span className="flex min-w-0 flex-col">
        <span className={`font-serif text-xl font-medium leading-none tracking-tight ${wordmark}`}>
          FieldLedger
        </span>
        {showAxiom ? (
          <span className={`mt-1 hidden font-sans text-[11px] font-medium leading-none sm:block ${tag}`}>
            by Axiom Group
          </span>
        ) : null}
      </span>
    </span>
  );
}
