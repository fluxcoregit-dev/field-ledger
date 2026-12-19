import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How FieldLedger, a product operated by Axiom Group, handles calculator inputs, cookies, advertising, and privacy rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="article mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">Privacy Policy</h1>
      <p>
        <strong>Last Updated:</strong> December 2026
      </p>
      <p>
        FieldLedger (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), a product operated by <strong>Axiom Group</strong> (
        <a href="https://axiomgroup.services" rel="noopener noreferrer">
          https://axiomgroup.services
        </a>
        ), respects your privacy. This Privacy Policy explains how information is handled when you visit FieldLedger.
      </p>

      <h2>1. Calculator Inputs Stay in Your Browser</h2>
      <p>
        All financial figures, tax brackets, mileage logs, and business metrics you enter into FieldLedger calculators are processed locally in your web browser. We do not store, log, or sell your personal financial inputs on our servers.
      </p>

      <h2>2. Information We Collect Automatically</h2>
      <p>
        When you access FieldLedger, our hosting provider and analytics tools may collect standard non-identifying technical data, including:
      </p>
      <ul>
        <li>Browser type, device type, and operating system</li>
        <li>Referring URLs, pages viewed, and time spent on a page</li>
        <li>Anonymized IP address and approximate region (such as country or state)</li>
      </ul>

      <h2>3. Google AdSense &amp; Advertising Cookies</h2>
      <p>
        We use <strong>Google AdSense</strong> to display advertisements and keep FieldLedger free to use.
      </p>
      <ul>
        <li>
          <strong>Third-Party Cookies:</strong> Third-party vendors, including Google, use cookies (such as the DoubleClick DART cookie) to serve ads based on your prior visits to FieldLedger or other websites on the internet.
        </li>
        <li>
          <strong>Personalized Advertising:</strong> Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites across the web.
        </li>
        <li>
          <strong>How to Opt Out:</strong> You may opt out of personalized advertising at any time by visiting{" "}
          <a href="https://google.com" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          . Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{" "}
          <a href="https://aboutads.info" rel="noopener noreferrer">
            AboutAds.info
          </a>
          .
        </li>
      </ul>

      <h2>4. Analytics &amp; Performance Monitoring</h2>
      <p>
        We use privacy-focused web analytics to measure page load speed, Core Web Vitals, and overall tool usage so we can improve calculator accuracy and site reliability.
      </p>

      <h2>5. US (CCPA/CPRA) &amp; UK/EU (GDPR) Privacy Rights</h2>
      <p>
        If you reside in California, the United Kingdom, or the European Economic Area, you have the right to request access to, correction of, or deletion of personal data we hold about you, as well as the right to opt out of targeted advertising via the cookie controls listed in Section 3. Because FieldLedger does not require user accounts or store calculator entries, we hold no personal financial records tied to your identity.
      </p>

      <h2>6. External Links</h2>
      <p>
        FieldLedger contains links to external websites, including official IRS publications, platform fee schedules, and our parent company, Axiom Group. We are not responsible for the privacy practices or content of third-party websites.
      </p>

      <h2>7. Contact Us</h2>
      <p>If you have questions about this Privacy Policy or how FieldLedger operates, contact us at:</p>
      <ul>
        <li>
          <strong>Email:</strong> <a href="mailto:contact@axiomgroup.services">contact@axiomgroup.services</a>
        </li>
        <li>
          <strong>Parent Company:</strong> Axiom Group (
          <a href="https://axiomgroup.services" rel="noopener noreferrer">
            https://axiomgroup.services
          </a>
          )
        </li>
      </ul>
    </div>
  );
}
