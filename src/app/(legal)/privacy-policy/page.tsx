import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How FieldLedger handles calculator inputs, logs, and advertising.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="article mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">Privacy policy</h1>
      <p>
        Calculator inputs are processed in your browser. FieldLedger does not require an account and does not store the income, mileage, price, or property figures you enter.
      </p>
      <p>
        The site may keep ordinary server logs needed to operate the pages, such as the time of a request and the page requested. Those logs are used to run and secure the site.
      </p>
      <p>
        Advertising is off until a Google AdSense publisher ID is configured. If ads are turned on, Google may use cookies or similar technology to serve and measure ads, under Google’s own policies. This page will describe that use while ads are active. You can manage ad personalization in your Google account settings.
      </p>
      <p>
        Do not enter Social Security numbers, bank account numbers, or other information a calculator does not ask for.
      </p>
    </div>
  );
}
