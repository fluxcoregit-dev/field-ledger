import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { NavigationProgressProvider } from "@/components/navigation/NavigationProgressProvider";
import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-serif",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://fieldledger.online"),
  title: {
    default: "FieldLedger — US niche financial calculators",
    template: "%s · FieldLedger",
  },
  description:
    "US calculators for freelance self-employment tax, SaaS churn and MRR, Airbnb ROI, 1099 versus W-2 offers, driver net pay, marketplace fees, and payment processing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} h-full`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6919795763596634"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-full flex-col font-sans antialiased text-stone-900">
        <NavigationProgressProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </NavigationProgressProvider>
      </body>
    </html>
  );
}
