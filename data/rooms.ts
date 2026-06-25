import type { Room } from '@/lib/types';

/**
 * Room inventory — exactly three categories. Edit copy, features, occupancy and
 * imagery here. Replace the image files at the referenced paths to swap photos.
 */
export const rooms: Room[] = [
  {
    id: 'non-ac',
    slug: 'kingsize-non-ac',
    name: 'Kingsize NON AC',
    tier: 'Comfortable Essentials',
    shortDescription:
      'A bright, well-ventilated room with a plush kingsize bed — easy comfort for two adults and a child.',
    longDescription:
      'Our Kingsize NON AC rooms are designed for travellers who value comfort and value in equal measure. ' +
      'A plush kingsize bed, fresh linen and a calm, airy layout make this an effortless choice for a couple ' +
      'with a child or a relaxed short stay. Enjoy daily housekeeping and round-the-clock room service without ' +
      'the premium price tag — and add an extra guest any time at a small additional cost.',
    features: ['Plush kingsize bed', 'Natural ventilation', 'Free Wi-Fi', 'Daily housekeeping', 'Attached bathroom', '24/7 room service'],
    occupancy: { adults: 2, children: 1, bed: '1 Kingsize bed' },
    extraGuestNote: 'Extra guest welcome — add one at an affordable additional cost.',
    pricePositioning: 'Best value',
    images: [
      {
        src: '/images/rooms/non-ac.jpg',
        alt: 'The Velvet Crest Kingsize NON AC room with a plush kingsize bed and warm natural light',
        width: 1400,
        height: 1000,
      },
    ],
    ctaLabel: 'Book this room',
    featured: true,
  },
  {
    id: 'deluxe-ac',
    slug: 'kingsize-deluxe-ac',
    name: 'Kingsize Deluxe AC',
    tier: 'The Signature Comfort',
    shortDescription:
      'Air-conditioned ease with a plush kingsize bed, premium bedding and a work desk — ideal for two adults and a child.',
    longDescription:
      'The Kingsize Deluxe AC is our most popular stay — a beautifully balanced room that pairs cool, quiet ' +
      'air conditioning with a plush kingsize bed and thoughtful touches. A dedicated work desk, flat-screen ' +
      'television and elegant lighting make it ideal for business travellers, couples and small families. ' +
      'Priority room service keeps everything a moment away, and an extra guest is welcome at a small additional cost.',
    features: ['Plush kingsize bed', 'Air conditioning', 'Premium bedding', 'Work desk', 'Flat-screen TV', '24/7 room service'],
    occupancy: { adults: 2, children: 1, bed: '1 Kingsize bed' },
    extraGuestNote: 'Extra guest welcome — add one at an affordable additional cost.',
    pricePositioning: 'Most popular',
    images: [
      {
        src: '/images/rooms/deluxe-ac.jpg',
        alt: 'The Velvet Crest Kingsize Deluxe AC room with a plush kingsize bed, warm wood tones and a seating nook',
        width: 1400,
        height: 1000,
      },
    ],
    ctaLabel: 'Book this room',
    featured: true,
  },
  {
    id: 'suite-ac',
    slug: 'kingsize-suite-ac',
    name: 'Kingsize Suite AC',
    tier: 'The Crest Suite',
    shortDescription:
      'Our most indulgent stay — a spacious air-conditioned suite with a plush kingsize bed and a separate sitting area.',
    longDescription:
      'The Kingsize Suite AC is The Velvet Crest at its finest. A generous, air-conditioned suite with a plush ' +
      'kingsize bed, a separate sitting area, premium toiletries and elevated finishes throughout — made for ' +
      'special occasions, longer stays and guests who simply want the very best. Settle in, unwind and let our ' +
      'priority room service take care of the rest; an extra guest is welcome at a small additional cost.',
    features: ['Plush kingsize bed', 'Separate sitting area', 'Air conditioning', 'Upgraded amenities', 'Premium toiletries', 'Priority room service'],
    occupancy: { adults: 2, children: 1, bed: '1 Kingsize bed' },
    extraGuestNote: 'Extra guest welcome — add one at an affordable additional cost.',
    pricePositioning: 'Signature luxury',
    images: [
      {
        src: '/images/rooms/suite-ac.jpg',
        alt: 'The Velvet Crest Kingsize Suite AC with a plush kingsize bed, separate sitting area and elegant drapery',
        width: 1400,
        height: 1000,
      },
    ],
    ctaLabel: 'Book this suite',
    featured: true,
  },
];

export const roomNames = rooms.map((r) => r.name);

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}
