import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description: "Website and application development, VAPT, web, network, API, cloud and infrastructure security, cybersecurity training, and website care.",
  alternates: { canonical: "/services" },
};

const groups = [
  { id: "build", number: "01", name: "BUILD", intro: "Digital products built around your work.", description: "From a clear website to a custom application, we shape the digital experience around the people who use it and the needs it serves.", items: [
    ["Website Development", "Purposeful business websites with clear information architecture, responsive layouts and maintainable foundations."],
    ["Application Development", "Web applications planned and built around your workflows, users and project requirements."],
    ["UI/UX Design", "User journeys, interface structure and visual design that make digital products easier to understand and use."],
    ["Custom Digital Solutions", "Technology solutions scoped to a specific business need, with a considered path from idea to delivery."],
  ] },
  { id: "secure", number: "02", name: "SECURE", intro: "Understand exposure. Strengthen controls.", description: "Authorized, agreed security work to help identify weaknesses and improve the security of websites, applications and infrastructure.", items: [
    ["Vulnerability Assessment and Penetration Testing (VAPT)", "A scoped assessment of agreed systems to identify and validate security weaknesses and communicate practical findings."],
    ["Web & Web Application Security", "Security assessment of websites and web applications, including relevant application and access-control risks."],
    ["Network Security", "Assessment of network exposure and access controls, with findings grounded in the agreed testing scope."],
    ["API Security", "Review of API security risks such as access control, authentication and data handling within an authorized scope."],
    ["Cloud Security", "Assessment of selected cloud security settings and exposure based on the environment and access agreed for the engagement."],
    ["Infrastructure Security", "Security review and testing of infrastructure components and configurations within an agreed scope."],
  ] },
  { id: "protect", number: "03", name: "PROTECT", intro: "Build safer habits. Maintain what you build.", description: "Practical support that helps people and digital services keep security in view over time.", items: [
    ["Cybersecurity Training", "Clear, practical training that helps participants understand cybersecurity concepts and apply safer practices."],
    ["Website Care & Security", "Scoped website maintenance, supported software updates, dependency vulnerability reviews and recurring security checks where agreed."],
  ] },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function ServicesPage() {
  return <main id="main-content" className="inner-page">
    <section className="page-hero"><div className="container"><p className="eyebrow"><span className="eyebrow-line" /> Services</p><h1>Technology services,<br /><span>with security in view.</span></h1><p>Websites and applications to build, cybersecurity work to understand and strengthen exposure, and practical protection for people and digital services.</p></div></section>
    <section className="section service-context" aria-labelledby="service-context-title"><div className="container service-context-layout"><div><p className="eyebrow"><span className="eyebrow-line" /> How we work</p><h2 id="service-context-title">Consider the product and the environment it lives in.</h2></div><div><p>Businesses rely on digital services to reach customers and support day-to-day work. PMAT brings development and cybersecurity into one company so both can be considered as a project takes shape.</p><p>Each engagement is discussed and scoped around its goals, context and access. Security testing is performed only with authorization and within agreed boundaries.</p></div></div></section>
    <section className="section service-sections" aria-label="PMAT services"><div className="container service-listing">{groups.map((group) => <section className="service-group" id={group.id} key={group.id} aria-labelledby={`${group.id}-title`}>
      <div className="service-group-heading"><div className="service-index">{group.number}</div><div><p className="eyebrow">{group.name}</p><h2 id={`${group.id}-title`}>{group.intro}</h2><p>{group.description}</p></div></div>
      <div className="service-card-grid">{group.items.map(([title, description], index) => <article className="service-card" key={title}><div className="service-card-top"><span className="service-card-number">{group.number}.{String(index + 1).padStart(2, "0")}</span><span className="service-card-icon" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></div><h3>{title}</h3><p>{description}</p><Link className="card-link" href={`/contact?service=${group.id}`}>Learn more <Arrow /></Link></article>)}</div>
    </section>)}</div></section>
    <section className="final-cta section"><div className="container final-cta-inner"><p className="eyebrow"><span className="eyebrow-line" /> Scope a conversation</p><h2>Start with what you<br /><span>need to accomplish.</span></h2><p>We’ll discuss the context, goals and a suitable scope for the work.</p><Link className="button button-primary" href="/contact">CONTACT PMAT <Arrow /></Link></div></section>
  </main>;
}
