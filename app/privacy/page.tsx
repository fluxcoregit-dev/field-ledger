import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How FieldLedger handles calculator inputs.",
};

export default function PrivacyPage() {
  return (
    <div className="article mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-heading text-4xl">Privacy</h1>
      <p>
        Calculator inputs are processed in your browser. FieldLedger does not require an account and does not store the income, mileage, or property figures you enter.
      </p>
      <p>
        The site may keep ordinary server logs needed to operate the pages, such as the time of a request and the page requested. If advertising is added later, the ad provider may use cookies or similar technology under its own policy. This page will be updated before ads that collect data are turned on.
      </p>
      <p>
        Do not enter Social Security numbers, bank account numbers, or other information a calculator does not ask for.
      </p>
    </div>
  );
}
