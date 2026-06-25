// Shared TypeScript types for The Velvet Crest content models.
// These shapes are the authoritative contract for the `data/*` modules.
// See specs/001-hotel-website/data-model.md.

export type RoomId = 'non-ac' | 'deluxe-ac' | 'suite-ac';

export interface ImageRef {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface Room {
  id: RoomId;
  slug: string;
  name: 'Kingsize NON AC' | 'Kingsize Deluxe AC' | 'Kingsize Suite AC';
  tier: string;
  shortDescription: string;
  longDescription: string;
  features: string[];
  occupancy: { adults: number; children: number; bed: string };
  extraGuestNote?: string;
  pricePositioning?: string;
  images: ImageRef[];
  ctaLabel?: string;
  featured?: boolean;
}

export interface BranchAddress {
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
}

export interface Branch {
  id: string;
  name: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  address: BranchAddress;
  geo?: { lat: number; lng: number };
  mapEmbedUrl?: string;
  mapLink: string;
  image?: ImageRef;
  hours?: string;
  ctaLabel?: string;
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon name
  featured?: boolean;
}

export type GalleryCategory =
  | 'room'
  | 'lobby'
  | 'exterior'
  | 'reception'
  | 'corridor'
  | 'experience';

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
  featured?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
  isPrimaryCta?: boolean;
  external?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location?: string;
  rating?: number;
}

export interface EnquirySubmission {
  name?: string;
  phone: string; // mandatory
  email?: string;
  roomType?: string;
  preferredBranch?: string;
  checkIn?: string; // YYYY-MM-DD
  checkOut?: string; // YYYY-MM-DD
  guests?: number;
  message?: string;
  sourcePage?: string;
  company?: string; // honeypot — must be empty
  _renderedAt?: number; // submit time-trap
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  description: string;
  primaryPhone: string;
  email?: string;
  enquiryEndpoint: string;
  siteUrl: string;
  defaultOgImage: string;
  socials?: SocialLink[];
}
