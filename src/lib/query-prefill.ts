"use client";

import { useEffect } from "react";

export function cleanQueryAmount(value: string | null): string | null {
  if (!value) return null;
  const cleaned = value.replace(/[^0-9.]/g, "");
  return cleaned ? cleaned : null;
}

export function useQueryPrefill(apply: (params: URLSearchParams) => void) {
  useEffect(() => {
    apply(new URLSearchParams(window.location.search));
    // Scenario links are read once when the calculator opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
