import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { OptimizedImage } from "@/components/optimized-image";
import { HeroVideo } from "@/components/hero-video";

const capabilities = [
  { number: "01", title: "BUILD", text: "Websites, applications and custom digital solutions designed around your business.", href: "/services#build" },
  { number: "02", title: "SECURE", text: "Clear, authorized security assessments that help uncover and address exposure.", href: "/services#secure" },
  { number: "03", title: "PROTECT", text: "Practical cybersecurity training and website care, scoped to your needs.", href: "/services#protect" },
];

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true">
          <div className="hero-poster" />
          <video className="hero-video" data-hero-video poster="/images/home-hero-poster.jpg" muted loop playsInline preload="metadata" />
          <div className="hero-overlay" />
        </div>
        <HeroVideo />
        <div className="container hero-inner">
          <p className="eyebrow"><span className="eyebrow-line" /> Technology development · Cybersecurity</p>
          <h1 id="hero-title">We build digital solutions.<br /><span>We secure the systems behind them.</span></h1>
          <p className="hero-supporting-copy">PM AZIMELU TECHNOLOGIES develops websites and applications, and helps businesses assess and strengthen the security of their digital environments.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/services#build">BUILD WITH US <span aria-hidden="true">↗</span></Link>
            <Link className="button button-secondary" href="/services#secure">SECURE YOUR BUSINESS <span aria-hidden="true">↗</span></Link>
          </div>
          <p className="hero-slogan">SECURE. CONNECT. PROTECT.</p>
        </div>
        <a className="hero-scroll" href="#introduction"><span /> Scroll to explore</a>
      </section>

      <section className="section intro-section" id="introduction" aria-labelledby="intro-title">
        <div className="container intro-layout">
          <div><p className="eyebrow"><span className="eyebrow-line" /> One technology partner</p><h2 id="intro-title">Development and cybersecurity, considered together.</h2></div>
          <div className="intro-copy"><p>From the first design decisions to the systems that support a live product, PMAT brings practical technology development and cybersecurity into the same conversation.</p><Link className="text-link" href="/services">Explore our services <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="section capability-section section-tinted" aria-labelledby="capabilities-title">
        <div className="container">
          <SectionHeading label="Our approach" title="Build. Secure. Protect." description="Three connected areas of work, shaped around the needs and scope of each engagement." id="capabilities-title" />
          <div className="capability-grid">{capabilities.map((item) => <Link className="capability-card" href={item.href} key={item.number}><span className="card-number">{item.number}</span><span className="capability-mark" aria-hidden="true">{item.number === "01" ? "B" : item.number === "02" ? "S" : "P"}</span><h3>{item.title}</h3><p>{item.text}</p><span className="card-link">Explore capability <span aria-hidden="true">↗</span></span></Link>)}</div>
        </div>
      </section>

      <section className="section home-services" aria-labelledby="services-title">
        <div className="container services-preview-layout">
          <div className="services-preview-copy"><p className="eyebrow"><span className="eyebrow-line" /> Selected services</p><h2 id="services-title">Clear work.<br />Thoughtful execution.</h2><p>Explore development, security assessment, infrastructure security and practical training services.</p><Link className="button button-dark" href="/services">VIEW ALL SERVICES <span aria-hidden="true">↗</span></Link></div>
          <div className="service-preview-list">
            <Link href="/services#build"><span>BUILD</span><strong>Website &amp; application development</strong><span aria-hidden="true">↗</span></Link>
            <Link href="/services#secure"><span>SECURE</span><strong>Vulnerability assessment &amp; penetration testing</strong><span aria-hidden="true">↗</span></Link>
            <Link href="/services#secure"><span>SECURE</span><strong>Web, API, network &amp; cloud security</strong><span aria-hidden="true">↗</span></Link>
            <Link href="/services#protect"><span>PROTECT</span><strong>Cybersecurity training &amp; website care</strong><span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section work-section section-dark" aria-labelledby="work-title">
        <div className="container work-layout">
          <div><p className="eyebrow"><span className="eyebrow-line" /> Experience &amp; selected work</p><h2 id="work-title">Careful work.<br /><span>Clear scope.</span></h2></div>
          <div className="work-card"><span className="work-label">EXPERIENCE &amp; SELECTED WORK</span><h3>Relevant experience, shared responsibly.</h3><p>PMAT&apos;s experience includes work predating its NABTES website project. Public project summaries are shared only with client approval and without confidential business or security assessment details.</p><span className="work-note">Approved project details can be discussed when relevant to an enquiry.</span></div>
        </div>
      </section>

      <section className="section founder-intro" aria-labelledby="founder-intro-title">
        <div className="container founder-intro-layout">
          <div className="founder-intro-image"><OptimizedImage src="/brand/PMAT-CEO.jpeg" alt="Peter Majesty Azimelu, founder of PM AZIMELU TECHNOLOGIES" width={640} height={800} sizes="(max-width: 760px) 100vw, 420px" className="founder-image" /></div>
          <div><p className="eyebrow"><span className="eyebrow-line" /> Founder</p><h2 id="founder-intro-title">Technology decisions with a security perspective.</h2><p>Founded by Peter Majesty Azimelu, PMAT brings development and cybersecurity experience together to help organisations make considered decisions about the systems they build and rely on.</p><Link className="text-link" href="/about#founder">Meet Peter <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="final-cta section" aria-labelledby="contact-heading"><div className="container final-cta-inner"><p className="eyebrow"><span className="eyebrow-line" /> Start a conversation</p><h2 id="contact-heading">What are you looking<br /><span>to build or secure?</span></h2><p>Tell us what your business is working on. We’ll start with your goals and the right scope.</p><Link className="button button-primary" href="/contact">CONTACT PMAT <span aria-hidden="true">↗</span></Link></div></section>
    </main>
  );
}
