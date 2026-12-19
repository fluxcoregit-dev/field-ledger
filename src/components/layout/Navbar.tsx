"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { calculators } from "@/config/calculators";

export function Navbar() {
  const router = useRouter();

  return (
    <header className="border-b border-border bg-card/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="font-heading text-xl tracking-tight text-primary">
          FieldLedger
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <label className="flex items-center gap-2">
            <span className="sr-only">Open a calculator</span>
            <select
              className="h-11 max-w-[14rem] rounded-lg border border-input bg-card px-2 text-sm"
              defaultValue=""
              onChange={(event) => {
                if (event.target.value) router.push(`/calculators/${event.target.value}`);
              }}
            >
              <option value="">Choose a calculator</option>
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
