import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';
import type { Branch } from '@/lib/types';

interface BuildMetadataInput {
  title: string;
  description?: string;
  path?: string; // route path, e.g. "/rooms"
  ogImage?: string;
  noIndex?: boolean;
}

const abs = (p: string): string =>
  p.startsWith('http') ? p : `${siteConfig.siteUrl}${p.startsWith('/') ? '' : '/'}${p}`;

/**
 * Build a page-specific Next.js Metadata object with sensible brand defaults,
 * canonical URL, and Open Graph / Twitter cards.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  ogImage,
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const fullTitle =
    title === siteConfig.brandName ? title : `${title} — ${siteConfig.brandName}`;
  const desc = description ?? siteConfig.description;
  const canonical = abs(path);
  const image = abs(ogImage ?? siteConfig.defaultOgImage);

  return {
    title: fullTitle,
    description: desc,
    alternates: { canonical },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: siteConfig.brandName,
      title: fullTitle,
      description: desc,
      url: canonical,
      images: [{ url: image, width: 1200, height: 630, alt: siteConfig.brandName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [image],
    },
  };
}

/** Site-level Hotel / LodgingBusiness JSON-LD. */
export function hotelJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: siteConfig.brandName,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    image: abs(siteConfig.defaultOgImage),
    telephone: siteConfig.primaryPhone,
    email: siteConfig.email,
    priceRange: '$$',
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: '24/7 Room Service', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Daily Housekeeping', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
    ],
    makesOffer: [
      { '@type': 'Offer', name: 'Kingsize NON AC' },
      { '@type': 'Offer', name: 'Kingsize Deluxe AC' },
      { '@type': 'Offer', name: 'Kingsize Suite AC' },
    ],
  };
}

/** Per-branch LocalBusiness / LodgingBusiness JSON-LD. */
export function branchJsonLd(branch: Branch): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: `${siteConfig.brandName} — ${branch.name}`,
    parentOrganization: siteConfig.brandName,
    url: `${siteConfig.siteUrl}/branches`,
    telephone: branch.phone,
    email: branch.email ?? siteConfig.email,
    image: branch.image ? abs(branch.image.src) : abs(siteConfig.defaultOgImage),
    address: {
      '@type': 'PostalAddress',
      streetAddress: [branch.address.line1, branch.address.line2].filter(Boolean).join(', '),
      addressLocality: branch.address.city,
      addressRegion: branch.address.state,
      postalCode: branch.address.postalCode,
      addressCountry: branch.address.country,
    },
    ...(branch.geo
      ? { geo: { '@type': 'GeoCoordinates', latitude: branch.geo.lat, longitude: branch.geo.lng } }
      : {}),
  };
}

/** Breadcrumb-free WebSite node useful for the home page. */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    logo: abs(siteConfig.defaultOgImage),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.primaryPhone,
      contactType: 'reservations',
    },
  };
}
