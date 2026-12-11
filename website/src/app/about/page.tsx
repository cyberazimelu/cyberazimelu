import type { Metadata } from "next";
import Link from "next/link";
import { OptimizedImage } from "@/components/optimized-image";
import { WorkingApproach } from "@/components/working-approach";

export const metadata: Metadata = {
  title: "About",
  description: "Meet PM AZIMELU TECHNOLOGIES, founded by Peter Majesty Azimelu to bring digital development and cybersecurity together.",
  alternates: { canonical: "/about" },
};

const credentials = ["CISSP", "CISM", "CEH v12", "CompTIA Security+"];
const values = [
  ["Clarity", "Explain the work, its scope and its findings in language people can use."],
  ["Responsibility", "Respect authorization, agreed boundaries and the sensitivity of systems and information."],
  ["Practicality", "Focus on solutions and next steps suited to the business context."],
  ["Care", "Approach digital products, people and security decisions with attention to detail."],
];

export default function AboutPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow"><span className="eyebrow-line" /> About PMAT</p>
          <h1>Build capability.<br /><span>Strengthen confidence.</span></h1>
          <p>PM AZIMELU TECHNOLOGIES brings technology development and cybersecurity together to help businesses build and secure digital environments.</p>
        </div>
      </section>

      <section className="section company-profile">
        <div className="container company-profile-layout">
          <p className="eyebrow"><span className="eyebrow-line" /> Company profile</p>
          <div>
            <h2>One company for digital development and cybersecurity.</h2>
            <p>PMAT works with businesses that need digital solutions and with organisations looking to better understand the security of their systems. Our work spans the development of websites and applications, authorized security assessment, and practical protection through training and scoped website care.</p>
            <p>We begin by understanding the need, then agree a clear scope and communicate the work in a way that supports good decisions.</p>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Direction &amp; principles</p>
            <h2>What guides the work.</h2>
          </div>
          <div className="mission-grid">
            <article><span>MISSION</span><h3>Make digital work more useful and more considered.</h3><p>Build practical technology solutions and help businesses understand and strengthen the security of their digital environments.</p></article>
            <article><span>VISION</span><h3>A more capable, security-conscious digital future.</h3><p>Support organisations as they create and rely on technology with confidence and care.</p></article>
          </div>
          <div className="values-grid">
            {values.map(([title, body], index) => (
              <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </div>
      </section>

      <WorkingApproach />

      <section id="founder" className="section founder-section" aria-labelledby="founder-heading">
        <div className="container founder-layout">
          <div className="founder-portrait">
            <OptimizedImage src="/brand/PMAT-CEO.jpeg" alt="Peter Majesty Azimelu, founder of PM AZIMELU TECHNOLOGIES" width={640} height={800} sizes="(max-width: 760px) 100vw, 420px" className="founder-image" />
          </div>
          <div className="founder-bio">
            <p className="eyebrow"><span className="eyebrow-line" /> Founder</p>
            <h2 id="founder-heading">Peter Majesty Azimelu</h2>
            <p className="founder-role">Founder, PM AZIMELU TECHNOLOGIES</p>
            <p>Peter Majesty Azimelu is a cybersecurity consultant, security researcher and technology professional focused on building digital systems and helping organisations secure them.</p>
            <p>His work includes network VAPT, penetration testing, application security, web and API security, cloud security and infrastructure security.</p>
            <div className="credential-list" aria-label="Founder qualifications">{credentials.map((credential) => <span key={credential}>{credential}</span>)}</div>
            <Link className="text-link" href="https://github.com/cyberazimelu" target="_blank" rel="noopener noreferrer">View work on GitHub <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
