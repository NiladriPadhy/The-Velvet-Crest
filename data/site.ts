import type { SiteConfig } from '@/lib/types';

/**
 * Global, single-source site configuration.
 *
 * Edit brand-wide values here. The enquiry endpoint can also be overridden at
 * build time via NEXT_PUBLIC_ENQUIRY_ENDPOINT (it is a PUBLIC Apps Script URL by
 * design — not a secret). Likewise NEXT_PUBLIC_SITE_URL overrides the canonical
 * base URL used for metadata/sitemap.
 */
export const siteConfig: SiteConfig = {
  brandName: 'The Velvet Crest',
  tagline: 'Where every stay feels handcrafted.',
  description:
    'The Velvet Crest is a premium hotel offering refined kingsize rooms with attentive ' +
    'round-the-clock room service across thoughtfully located branches. Comfortable ' +
    'NON AC, Deluxe AC and Suite AC stays designed for families, couples and business travellers.',
  primaryPhone: '+91 98765 43210',
  email: 'reservations@thevelvetcrest.com',
  enquiryEndpoint:
    process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ??
    'https://script.google.com/macros/s/AKfycbyXRvBqPZPifQwwyJFd5kZlPMYtPOe1VpsTUtgZjHtQ7Drt_qqE3HBbzQiwSjwGfXA/exec',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://thevelvetcrest.vercel.app').replace(
    /\/$/,
    '',
  ),
  defaultOgImage: '/images/brand/og-default.jpg',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com', icon: 'Instagram' },
    { label: 'Facebook', href: 'https://facebook.com', icon: 'Facebook' },
    { label: 'WhatsApp', href: 'https://wa.me/919876543210', icon: 'MessageCircle' },
  ],
};
