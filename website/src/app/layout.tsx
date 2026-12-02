import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_URL } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "PM AZIMELU TECHNOLOGIES | Digital Solutions & Cybersecurity",
    template: "%s | PM AZIMELU TECHNOLOGIES",
  },
  description: "PM AZIMELU TECHNOLOGIES builds digital solutions and helps businesses secure their websites, applications, networks, and infrastructure.",
  applicationName: "PM AZIMELU TECHNOLOGIES",
  authors: [{ name: "Peter Majesty Azimelu" }],
  creator: "PM AZIMELU TECHNOLOGIES",
  publisher: "PM AZIMELU TECHNOLOGIES",
  alternates: { canonical: "/" },
  openGraph: {
    title: "PM AZIMELU TECHNOLOGIES | Digital Solutions & Cybersecurity",
    description: "PM AZIMELU TECHNOLOGIES develops websites and applications and helps businesses assess and strengthen the security of their digital environments.",
    url: "/",
    siteName: "PM AZIMELU TECHNOLOGIES",
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/home-hero-poster.jpg", width: 1600, height: 900, alt: "PM AZIMELU TECHNOLOGIES — digital development and cybersecurity" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PM AZIMELU TECHNOLOGIES | Digital Solutions & Cybersecurity",
    description: "PM AZIMELU TECHNOLOGIES develops websites and applications and helps businesses assess and strengthen the security of their digital environments.",
    images: ["/images/home-hero-poster.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PM AZIMELU TECHNOLOGIES",
    url: SITE_URL,
    email: "info@pmazimelutechnologies.com",
    description: "Digital development and cybersecurity services for businesses.",
    founder: { "@type": "Person", name: "Peter Majesty Azimelu" },
  };
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />{children}<SiteFooter />
      </body>
    </html>
  );
}
