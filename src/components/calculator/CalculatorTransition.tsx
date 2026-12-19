"use client";

import { LoaderCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { useNavigationProgress } from "@/components/navigation/NavigationProgressProvider";

export function CalculatorTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const { isPending, pendingLabel } = useNavigationProgress();

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    if (isPending) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [isPending]);

  return (
    <div className="relative">
      <div
        className={`transition-opacity duration-150 ${
          isPending ? "pointer-events-none opacity-45" : "opacity-100"
        }`}
      >
        <div key={pathname} className={isPending ? undefined : "calculator-enter"}>
          {children}
        </div>
      </div>
      {isPending ? (
        <div className="pointer-events-none absolute inset-x-0 top-24 z-20 flex justify-center px-4">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#0B281E] px-4 py-2 font-mono text-xs text-white shadow-lg">
            <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
            Switching to {pendingLabel ?? "calculator"}...
          </p>
        </div>
      ) : null}
    </div>
  );
}
