import Link from "next/link";

const footerLinks = [["Home", "/"], ["What PMAT Does", "/what-pmat-does"], ["Services", "/services"], ["About", "/about"], ["Contact", "/contact"]] as const;
const socialLinks = [
  { name: "Threads", href: "https://www.threads.com/@pmazimelutechnologies", mark: "@" },
  { name: "Instagram", href: "https://www.instagram.com/pmazimelutechnologies/", mark: "instagram" },
  { name: "Facebook", href: "https://www.facebook.com/share/1Kiy1hHFi4/?mibextid=wwXIfr", mark: "f" },
  { name: "TikTok", href: "https://www.tiktok.com/@pmazimelutechnologies", mark: "♪" },
] as const;

function SocialMark({ mark }: { mark: (typeof socialLinks)[number]["mark"] }) {
  if (mark === "instagram") {
    return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="social-icon-dot" cx="17.6" cy="6.7" r=".9" /></svg>;
  }

  return <span aria-hidden="true" className={`social-mark social-mark-${mark === "@" ? "threads" : mark === "f" ? "facebook" : "tiktok"}`}>{mark}</span>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand"><p className="footer-company">PM AZIMELU<br />TECHNOLOGIES</p><p className="footer-slogan">SECURE. CONNECT. PROTECT.</p><p>Digital development and cybersecurity for businesses.</p></div>
      <nav className="footer-nav" aria-label="Main footer navigation"><span className="footer-label">EXPLORE</span>{footerLinks.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}</nav>
      <nav className="footer-nav" aria-label="Service links"><span className="footer-label">SERVICES</span><Link href="/services#build">Build</Link><Link href="/services#secure">Secure</Link><Link href="/services#protect">Protect</Link></nav>
      <div className="footer-contact">
        <span className="footer-label">BUSINESS ENQUIRIES</span>
        <a href="mailto:info@pmazimelutechnologies.com">info@pmazimelutechnologies.com</a>
        <span className="footer-label footer-social-label">SOCIAL</span>
        <nav className="social-links" aria-label="PM AZIMELU TECHNOLOGIES social profiles">
          {socialLinks.map(({ name, href, mark }) => (
            <a href={href} key={name} target="_blank" rel="noopener noreferrer" aria-label={`${name} — PM AZIMELU TECHNOLOGIES`}>
              <SocialMark mark={mark} />
            </a>
          ))}
        </nav>
        <a href="https://github.com/cyberazimelu" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} PM AZIMELU TECHNOLOGIES</span><span>SECURE. CONNECT. PROTECT.</span></div>
  </footer>;
}
