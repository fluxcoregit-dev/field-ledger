"use client";

import { useState } from "react";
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
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  prefix?: string;
  suffix?: string;
  slider?: { min: number; max: number; step: number };
}) {
  const currency = prefix === "$";
  const [focused, setFocused] = useState(false);
  const shown = currency && !focused ? formatCurrencyInput(value) : value;
  const sliderValue = parseAmount(value);

  return (
    <div className="grid content-start gap-1.5 self-start">
      <label className="text-sm font-medium text-foreground" htmlFor={id}>
        {label}
      </label>
      <div className="flex h-11 items-center rounded-lg border border-input bg-card px-2.5 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
        {prefix ? (
          <span className="shrink-0 select-none pr-1.5 text-sm text-muted-foreground">{prefix}</span>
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
          className="h-11 min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 py-0 shadow-none focus-visible:border-0 focus-visible:ring-0 md:text-sm dark:bg-transparent"
        />
        {suffix ? (
          <span className="shrink-0 select-none pl-1.5 text-sm text-muted-foreground">{suffix}</span>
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
          className="mt-1 h-11 w-full accent-primary"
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
    <div className="grid content-start gap-1.5 self-start">
      <label className="text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 rounded-lg border border-input bg-card px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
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
      <span className="text-sm font-medium">{label}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`min-h-11 rounded-lg border px-3 text-sm ${value === option.value ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ResultRow({ label, value, emphasize = false }: { label: string; value: string; emphasize?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border/70 py-2 last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`text-right font-medium ${emphasize ? "font-heading text-xl text-primary" : ""}`}>{value}</span>
    </div>
  );
}

export function ResultSection({ title }: { title: string }) {
  return <h2 className="pt-1 font-heading text-lg text-foreground">{title}</h2>;
}
