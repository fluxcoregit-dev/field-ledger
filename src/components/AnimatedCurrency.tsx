"use client";

import { useEffect, useRef, useState } from "react";
import { money } from "@/lib/format";

function easeOut(progress: number): number {
  return 1 - (1 - progress) ** 3;
}

export function AnimatedCurrency({
  value,
  digits = 0,
  prefix = "",
  className,
}: {
  value: number;
  digits?: number;
  prefix?: string;
  className?: string;
}) {
  const target = Number.isFinite(value) ? value : 0;
  const [shown, setShown] = useState(target);
  const fromRef = useRef(target);
  const frameRef = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || fromRef.current === target) {
      fromRef.current = target;
      setShown(target);
      return;
    }

    const start = performance.now();
    const from = fromRef.current;
    const delta = target - from;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 250);
      setShown(from + delta * easeOut(progress));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
        return;
      }
      fromRef.current = target;
      setShown(target);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target]);

  return (
    <span className={`font-mono tabular-nums ${className ?? ""}`}>
      {prefix}
      {money(shown, digits)}
    </span>
  );
}
