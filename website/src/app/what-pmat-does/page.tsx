import type { Metadata } from "next";
import Link from "next/link";
import { WorkingApproach } from "@/components/working-approach";

export const metadata: Metadata = {
  title: "What PMAT Does",
  description: "Learn how PM AZIMELU TECHNOLOGIES combines digital development with cybersecurity through Build, Secure and Protect.",
  alternates: { canonical: "/what-pmat-does" },
};

const pillars = [
  { title: "BUILD", body: "We design and develop websites, applications and custom digital solutions. The work starts with understanding the audience, the business need and what a useful outcome should do." },
  { title: "SECURE", body: "We perform authorized, scoped security assessment across websites, applications, APIs, networks, cloud environments and infrastructure. Findings are communicated clearly so teams can decide how to address them." },
  { title: "PROTECT", body: "We support safer practices through cybersecurity training and scoped website care, including supported updates and security checks agreed for the engagement." },
];

export default function WhatPmatDoesPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="eyebrow-line" /> What PMAT does</p>
          <h1>Technology development<br /><span>and cybersecurity.</span></h1>
          <p>PM AZIMELU TECHNOLOGIES builds websites and applications, and helps organisations assess and strengthen the security of their digital environments.</p>
        </div>
      </section>

      <section className="section what-intro">
        <div className="container what-intro-layout">
          <p className="eyebrow"><span className="eyebrow-line" /> Our work</p>
          <div>
            <h2>Consider the product and the environment it lives in.</h2>
            <p>Businesses rely on digital services to reach customers and support day-to-day work. PMAT brings development and cybersecurity into one company so both can be considered as a project takes shape.</p>
            <p>Each engagement is discussed and scoped around its goals, context and access. Security testing is performed only with authorization and within agreed boundaries.</p>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> How the offering fits together</p>
            <h2>Build. Secure. Protect.</h2>
            <p>Connected areas of work, each with a clear purpose.</p>
          </div>
          <div className="what-pillar-grid">
            {pillars.map((pillar, index) => (
              <article className="what-pillar" key={pillar.title}>
                <span>0{index + 1}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
                <Link className="text-link" href={`/services#${pillar.title.toLowerCase()}`}>Explore {pillar.title.toLowerCase()} services <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WorkingApproach />

      <section className="final-cta section">
        <div className="container final-cta-inner">
          <p className="eyebrow"><span className="eyebrow-line" /> Let&apos;s discuss your needs</p>
          <h2>Technology that works<br /><span>for your business.</span></h2>
          <p>Tell us what you are planning to build or looking to secure.</p>
          <Link className="button button-primary" href="/contact">GET IN TOUCH <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
