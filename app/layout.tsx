import type { Metadata } from 'next';
import { fontDisplay, fontBody } from '@/app/fonts';
import { siteConfig } from '@/data/site';
import { hotelJsonLd, organizationJsonLd } from '@/lib/seo';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingBookNow } from '@/components/layout/FloatingBookNow';
import { EnquiryProvider } from '@/components/enquiry/EnquiryProvider';
import { JsonLd } from '@/components/seo/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — Premium Hotel Stays with 24/7 Room Service`,
    template: `%s — ${siteConfig.brandName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.brandName,
  keywords: [
    'The Velvet Crest',
    'premium hotel',
    'room service hotel',
    'kingsize deluxe AC room',
    'kingsize suite AC',
    'kingsize non AC room',
    'hotel booking enquiry',
  ],
  authors: [{ name: siteConfig.brandName }],
  openGraph: {
    type: 'website',
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — Premium Hotel Stays`,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    images: [{ url: siteConfig.defaultOgImage, width: 1200, height: 630, alt: siteConfig.brandName }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.brandName} — Premium Hotel Stays`,
    description: siteConfig.description,
    images: [siteConfig.defaultOgImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body>
        <JsonLd id="ld-hotel" data={hotelJsonLd()} />
        <JsonLd id="ld-org" data={organizationJsonLd()} />
        <a
          href="#main"
          className="sr-only-field focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-crest-ink focus:px-4 focus:py-2 focus:text-crest-cream"
        >
          Skip to content
        </a>
        <EnquiryProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingBookNow />
        </EnquiryProvider>
      </body>
    </html>
  );
}
