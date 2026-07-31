import type { Metadata, Viewport } from "next";
import { Inter, Manrope, Source_Serif_4 } from "next/font/google";
import { contact, person, site } from "@/data/profile";
import "./globals.css";

/* Three faces, three jobs: structure, reading, emphasis. All self-hosted by
   next/font, so no request leaves the visitor's browser for a font. */
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  authors: [{ name: person.name }],
  creator: person.name,
  openGraph: {
    type: "profile",
    locale: "en_GB",
    url: "/",
    siteName: person.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f4ef",
  colorScheme: "light",
};

/**
 * Structured data covers only what is verified: the name, the professional
 * title Casper gave, the site itself, and the LinkedIn profile he supplied.
 * No employer, school or qualification is asserted, because none has been
 * confirmed. Add `alumniOf` / `worksFor` here once they are real.
 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.title,
  description: site.description,
  url: site.url,
  sameAs: [contact.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={site.locale}
      className={`${manrope.variable} ${inter.variable} ${sourceSerif.variable}`}
    >
      <head>
        {/* Without JavaScript the reveal animation must not hide the page. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
