"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useNavigationProgress } from "@/components/navigation/NavigationProgressProvider";

export function NavigationLink({
  href,
  label,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { label?: string }) {
  const { navigateTo } = useNavigationProgress();
  const target = typeof href === "string" ? href : href.pathname ?? "";

  return (
    <Link
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        navigateTo(target, label);
      }}
      {...props}
    />
  );
}
