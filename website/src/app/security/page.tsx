import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security and Vulnerability Disclosure",
  description: "PM AZIMELU TECHNOLOGIES' responsible vulnerability disclosure expectations and reporting status.",
  alternates: { canonical: "/security" },
};

export default function SecurityPage() {
  return <main id="main-content" className="inner-page">
    <section className="page-hero"><div className="container"><p className="eyebrow"><span className="eyebrow-line" /> Security</p><h1>Vulnerability<br /><span>disclosure.</span></h1><p>Guidance for reporting a potential security issue affecting PM AZIMELU TECHNOLOGIES.</p></div></section>
    <section className="section"><div className="container security-policy">
      <section aria-labelledby="reporting-title"><h2 id="reporting-title">Reporting a vulnerability</h2><p>Send vulnerability reports to <a href="mailto:security@pmazimelutechnologies.com">security@pmazimelutechnologies.com</a>.</p><p>External email delivery has not been verified. Do not assume a report has been received until PMAT confirms receipt.</p></section>
      <section aria-labelledby="expectations-title"><h2 id="expectations-title">Responsible disclosure expectations</h2><p>Include a concise description of the suspected issue, the affected PMAT-owned website or service, steps needed to reproduce it, and any relevant impact. Avoid including personal data, secrets, or information belonging to other people.</p><p>Give PMAT a reasonable opportunity to review and address a report before publicly disclosing technical details. Keep communications factual and limit any evidence to what is necessary to explain the issue.</p></section>
      <section aria-labelledby="authorization-title"><h2 id="authorization-title">Authorization and testing limits</h2><p>Submitting a report does not grant permission to continue testing, access data, change systems, or perform any other activity. Testing is permitted only when PMAT has separately provided explicit authorization and agreed written scope.</p><p>Do not attempt to access another person&apos;s data, disrupt services, establish persistence, use social engineering, or expand testing beyond an authorized scope. Stop testing and report the observation to the address above.</p></section>
      <section aria-labelledby="rewards-title"><h2 id="rewards-title">Rewards</h2><p>PMAT does not operate a bug bounty program and does not promise financial rewards for vulnerability reports.</p></section>
    </div></section>
  </main>;
}
