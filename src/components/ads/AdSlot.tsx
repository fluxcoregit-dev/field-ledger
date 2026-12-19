"use client";

import { useEffect } from "react";

export function AdSlot({ placement }: { placement: "after-calculator" | "after-guide" }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;

  useEffect(() => {
    if (!client || !slot) return;
    try {
      const ads = (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle ?? [];
      ads.push({});
      (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle = ads;
    } catch {
      // Ad blockers and a missing script should not break the calculator.
    }
  }, [client, slot, placement]);

  if (!client || !slot) return null;

  return (
    <aside
      className="my-6 flex min-h-[90px] items-center justify-center overflow-hidden rounded-md border border-dashed border-stone-300 bg-white"
      style={{ minHeight: 90 }}
      aria-label="Advertisement"
      data-ad-placement={placement}
    >
      <ins
        className="adsbygoogle block min-h-[90px] w-full"
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
