import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import "./globals.css";

const sans = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "FieldLedger — US niche financial calculators",
    template: "%s · FieldLedger",
  },
  description:
    "US calculators for freelance self-employment tax, SaaS churn and MRR, Airbnb ROI, 1099 versus W-2 offers, driver net pay, S corp salary, freelance rates, and Etsy profit.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
