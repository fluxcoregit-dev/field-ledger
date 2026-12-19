"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FieldLedgerLogo } from "@/components/brand/FieldLedgerLogo";
import { calculators } from "@/config/calculators";

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const activeSlug = pathname.startsWith("/calculators/") ? pathname.slice("/calculators/".length) : "";
  const selected = calculators.some((item) => item.slug === activeSlug) ? activeSlug : "";

  return (
    <header className="border-b border-stone-300 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" aria-label="FieldLedger home" className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-stone-900/30">
          <FieldLedgerLogo showAxiom />
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <label className="flex items-center gap-2">
            <span className="sr-only">Open a calculator</span>
            <select
              className="h-11 max-w-[14rem] rounded-md border border-stone-300 bg-card px-2 text-sm outline-none focus-visible:border-stone-900"
              value={selected}
              onChange={(event) => {
                const slug = event.target.value;
                router.push(slug ? `/calculators/${slug}` : "/");
              }}
            >
              <option value="">All calculators</option>
              {calculators.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.shortTitle}
                </option>
              ))}
            </select>
          </label>
          <Link href="/methodology" className="hover:text-primary">
            Methodology
          </Link>
          <Link href="/about" className="hover:text-primary">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
