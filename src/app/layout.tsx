import type { Metadata } from "next";
import { Cormorant_Garamond, Tenor_Sans, Jost } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { siteConfig } from "@/lib/site";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  weight: ["300", "400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const captionFont = Tenor_Sans({
  variable: "--font-caption",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = Jost({
  variable: "--font-body",
  weight: ["300", "400"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ADMARA STUDIO",
    template: "%s — ADMARA STUDIO",
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: "ADMARA STUDIO",
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "ADMARA STUDIO",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ADMARA STUDIO",
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "PhotographicBusiness",
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.url,
    image: siteConfig.ogImage,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangkok",
      addressRegion: "Thailand",
      addressCountry: "TH",
    },
    areaServed: "Worldwide",
  };

  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${captionFont.variable} ${bodyFont.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <div className="grain" />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
