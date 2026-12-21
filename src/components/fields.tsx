"use client";

import { useState, type ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { formatCurrencyInput, parseAmount, sanitizeAmountInput } from "@/lib/format";

export { parseAmount };

export function NumberField({
  id,
  label,
  hint,
  value,
  onChange,
  prefix,
  suffix,
  slider,
  presets,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
  slider?: { min: number; max: number; step: number };
  presets?: { value: string; label: string }[];
}) {
  const currency = prefix === "$";
  const [focused, setFocused] = useState(false);
  const shown = currency && !focused ? formatCurrencyInput(value) : value;
  const sliderValue = parseAmount(value);

  return (
    <div className="grid content-start gap-1.5 self-start">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="font-sans text-sm font-semibold leading-[1.4] text-foreground" htmlFor={id}>
          {label}
        </label>
        {presets ? (
          <div className="flex flex-wrap gap-1">
            {presets.map((preset) => (
              <button
                key={preset.value}
                type="button"
                onClick={() => onChange(preset.value)}
                className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-md border px-2.5 font-mono text-xs font-medium leading-none tabular-nums transition-transform active:scale-[0.98] ${
                  value === preset.value
                    ? "border-stone-900 bg-stone-900 text-white"
                    : "border-stone-300 bg-white text-stone-700 hover:border-stone-900"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div className="flex h-11 items-center rounded-md border border-stone-300 bg-white px-2.5 focus-within:border-stone-900">
        {prefix ? (
          <span className="shrink-0 select-none pr-1.5 font-mono text-[15px] font-medium leading-none tabular-nums text-muted-foreground">{prefix}</span>
        ) : null}
        <Input
          id={id}
          inputMode="decimal"
          type="text"
          autoComplete="off"
          value={shown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(event) => onChange(sanitizeAmountInput(event.target.value))}
          className="h-11 min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 py-0 font-mono text-[15px] font-medium leading-none tabular-nums shadow-none focus-visible:border-0 focus-visible:ring-0 md:text-[15px] dark:bg-transparent"
        />
        {suffix ? (
          <span className="shrink-0 select-none pl-1.5 font-mono text-[15px] font-medium leading-none tabular-nums text-muted-foreground">{suffix}</span>
        ) : null}
      </div>
      {slider ? (
        <input
          type="range"
          min={slider.min}
          max={slider.max}
          step={slider.step}
          value={Number.isFinite(sliderValue) ? sliderValue : slider.min}
          onChange={(event) => onChange(event.target.value)}
          aria-label={`${label} slider`}
          className="mt-1 h-11 w-full accent-stone-900"
        />
      ) : null}
      {hint ? <p className="text-xs leading-5 text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="grid min-w-0 content-start gap-1.5 self-start">
      <label className="font-sans text-sm font-semibold leading-[1.4]" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full min-w-0 max-w-full rounded-md border border-stone-300 bg-white px-2.5 font-sans text-sm outline-none focus-visible:border-stone-900"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function PresetButtons({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-1.5 sm:col-span-2">
      <span className="font-sans text-sm font-semibold leading-[1.4]">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`min-h-10 rounded-md border px-2.5 font-mono text-[15px] font-medium leading-none tabular-nums transition-transform active:scale-[0.98] ${
              value === option.value ? "border-stone-900 bg-stone-900 text-white" : "border-stone-300 bg-white"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MoreFields({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-md border border-stone-200 bg-[#faf9f6] sm:col-span-2">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-3 py-2 font-sans text-sm font-semibold leading-[1.4] text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <span className="font-mono text-xs font-medium text-muted-foreground group-open:hidden">Show</span>
        <span className="hidden font-mono text-xs font-medium text-muted-foreground group-open:inline">Hide</span>
      </summary>
      <div className="grid gap-4 border-t border-stone-200 p-3 sm:grid-cols-2 sm:p-4">{children}</div>
    </details>
  );
}

export function ResultRow({ label, value, emphasize = false }: { label: string; value: string; emphasize?: boolean }) {
  return (
    <div
      data-result-row=""
      className={`flex items-baseline justify-between gap-4 py-2 ${
        emphasize ? "mt-1 border-t-[3px] border-double border-stone-300 pt-3 font-semibold" : "border-b border-stone-200"
      }`}
    >
      <span data-result-label="" className={`font-sans text-sm leading-[1.4] ${emphasize ? "font-semibold text-foreground" : "font-medium text-muted-foreground"}`}>{label}</span>
      <span data-result-value="" className="text-right font-mono text-[15px] font-medium leading-none tabular-nums">{value}</span>
    </div>
  );
}

export function ResultSection({ title }: { title: string }) {
  return <h2 className="pt-1 font-sans text-xl font-semibold leading-[1.3] tracking-[-0.015em] text-foreground md:text-[22px]">{title}</h2>;
}

function share(part: number, total: number): number {
  if (total <= 0) return 0;
  return (Math.max(0, part) / total) * 100;
}

export function BreakdownBar({
  net,
  taxes,
  fees,
  netLabel = "Net take-home",
  taxLabel = "Taxes/deductions",
  feeLabel = "Platform/SE fees",
}: {
  net: number;
  taxes: number;
  fees: number;
  netLabel?: string;
  taxLabel?: string;
  feeLabel?: string;
}) {
  const parts = [
    { key: "net", value: Math.max(0, net), label: netLabel, color: "bg-[#0F5132]" },
    { key: "tax", value: Math.max(0, taxes), label: taxLabel, color: "bg-amber-600" },
    { key: "fee", value: Math.max(0, fees), label: feeLabel, color: "bg-stone-400" },
  ].filter((part) => part.value > 0);
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const labeled = parts.map((part, index) => {
    const pctValue = index === parts.length - 1 && total > 0
      ? Math.max(0, 100 - parts.slice(0, -1).reduce((sum, item) => sum + share(item.value, total), 0))
      : share(part.value, total);
    return { ...part, pctValue };
  });

  if (labeled.length === 0) return null;

  return (
    <div className="mt-4">
      <div
        className="flex h-[10px] overflow-hidden rounded-sm bg-[#f3f2ee]"
        role="img"
        aria-label={labeled.map((part) => `${part.label} ${part.pctValue.toFixed(0)}%`).join(", ")}
      >
        {labeled.map((part) => (
          <span key={part.key} className={`h-full ${part.color} transition-all duration-300 ease-out`} style={{ width: `${part.pctValue}%` }} />
        ))}
      </div>
      <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.08em] tabular-nums text-muted-foreground">
        {labeled.map((part) => (
          <span key={part.key}>
            <span className={`mr-1 inline-block size-1.5 rounded-sm ${part.color}`} />
            {part.label} {part.pctValue.toFixed(0)}%
          </span>
        ))}
      </p>
    </div>
  );
}
