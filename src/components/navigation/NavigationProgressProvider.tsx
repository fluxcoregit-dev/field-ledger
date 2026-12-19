"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from "react";

type NavigationProgressValue = {
  navigateTo: (href: string, label?: string) => void;
  isPending: boolean;
  pendingLabel: string | null;
};

const NavigationProgressContext = createContext<NavigationProgressValue | null>(null);

export function useNavigationProgress() {
  const value = useContext(NavigationProgressContext);
  if (!value) {
    throw new Error("useNavigationProgress must be used within NavigationProgressProvider");
  }
  return value;
}

export function NavigationProgressProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isTransitionPending, startTransition] = useTransition();
  const [pendingLabel, setPendingLabel] = useState<string | null>(null);
  const [bar, setBar] = useState<"idle" | "pending" | "complete">("idle");
  const previousPath = useRef(pathname);

  const navigateTo = useCallback(
    (href: string, label?: string) => {
      setPendingLabel(label ?? null);
      setBar("pending");
      startTransition(() => {
        router.push(href);
      });
    },
    [router, startTransition],
  );

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setBar("complete");
    const timer = window.setTimeout(() => {
      setBar("idle");
      setPendingLabel(null);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const value = useMemo(
    () => ({
      navigateTo,
      isPending: isTransitionPending || bar === "pending",
      pendingLabel,
    }),
    [navigateTo, isTransitionPending, bar, pendingLabel],
  );

  const width = bar === "complete" ? "100%" : bar === "pending" || isTransitionPending ? "85%" : "0%";
  const visible = bar !== "idle" || isTransitionPending;

  return (
    <NavigationProgressContext.Provider value={value}>
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-emerald-500 transition-[width,opacity] duration-200 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ width }}
      />
      {children}
    </NavigationProgressContext.Provider>
  );
}
