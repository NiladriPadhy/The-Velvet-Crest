import type { Branch } from '@/lib/types';

/**
 * Branch directory. Demo location, phone and address details — replace with real
 * branch information before production. Swap images at the referenced paths.
 */
export const branches: Branch[] = [
  {
    id: 'city-centre',
    name: 'City Centre',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    email: 'citycentre@thevelvetcrest.com',
    address: {
      line1: '14 Marlowe Avenue',
      line2: 'Central Business District',
      city: 'Bengaluru',
      state: 'Karnataka',
      postalCode: '560001',
      country: 'India',
    },
    geo: { lat: 12.9716, lng: 77.5946 },
    mapEmbedUrl:
      'https://www.google.com/maps?q=Bengaluru%20Central%20Business%20District&output=embed',
    mapLink: 'https://maps.google.com/?q=Bengaluru+Central+Business+District',
    image: {
      src: '/images/branches/city-centre.jpg',
      alt: 'The Velvet Crest City Centre branch exterior with a landscaped pool courtyard',
      width: 1400,
      height: 1000,
    },
    hours: 'Front desk: 24×7',
    ctaLabel: 'Enquire about this branch',
  },
  {
    id: 'lakeside',
    name: 'Lakeside',
    phone: '+91 98765 43211',
    whatsapp: '+91 98765 43211',
    email: 'lakeside@thevelvetcrest.com',
    address: {
      line1: '7 Promenade Road',
      line2: 'Lakeside',
      city: 'Udaipur',
      state: 'Rajasthan',
      postalCode: '313001',
      country: 'India',
    },
    geo: { lat: 24.5854, lng: 73.7125 },
    mapEmbedUrl: 'https://www.google.com/maps?q=Udaipur%20Lakeside&output=embed',
    mapLink: 'https://maps.google.com/?q=Udaipur+Lakeside',
    image: {
      src: '/images/branches/lakeside.jpg',
      alt: 'The Velvet Crest Lakeside branch at dusk with a reflective infinity pool',
      width: 1400,
      height: 1000,
    },
    hours: 'Front desk: 24×7',
    ctaLabel: 'Enquire about this branch',
  },
  {
    id: 'airport',
    name: 'Airport',
    phone: '+91 98765 43212',
    whatsapp: '+91 98765 43212',
    email: 'airport@thevelvetcrest.com',
    address: {
      line1: '21 Skyline Boulevard',
      line2: 'Airport Approach Road',
      city: 'Hyderabad',
      state: 'Telangana',
      postalCode: '500108',
      country: 'India',
    },
    geo: { lat: 17.2403, lng: 78.4294 },
    mapEmbedUrl: 'https://www.google.com/maps?q=Hyderabad%20Airport&output=embed',
    mapLink: 'https://maps.google.com/?q=Hyderabad+Airport',
    image: {
      src: '/images/branches/airport.jpg',
      alt: 'The Velvet Crest Airport branch illuminated at twilight with palm-lined frontage',
      width: 1400,
      height: 1000,
    },
    hours: 'Front desk: 24×7',
    ctaLabel: 'Enquire about this branch',
  },
];

export const branchNames = branches.map((b) => b.name);

export function getBranchById(id: string): Branch | undefined {
  return branches.find((b) => b.id === id);
}
