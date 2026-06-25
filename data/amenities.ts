import type { Amenity } from '@/lib/types';

/**
 * Stay benefits — tuned to a room-service-first hotel. No restaurant/dining is
 * presented as a major offering. `icon` values map to lucide-react icon names
 * resolved in the AmenitiesGrid component.
 */
export const amenities: Amenity[] = [
  {
    id: 'room-service',
    title: '24/7 Room Service',
    description: 'Round-the-clock in-room service for whatever you need, whenever you need it.',
    icon: 'ConciergeBell',
    featured: true,
  },
  {
    id: 'housekeeping',
    title: 'Daily Housekeeping',
    description: 'Fresh linen and a spotless room every day of your stay.',
    icon: 'Sparkles',
    featured: true,
  },
  {
    id: 'ac-options',
    title: 'AC & Non-AC Rooms',
    description: 'Choose the climate comfort that suits you — from value to fully air-conditioned.',
    icon: 'Snowflake',
    featured: true,
  },
  {
    id: 'family',
    title: 'Family-Friendly Stays',
    description: 'Spacious kingsize rooms made for couples and small families travelling together.',
    icon: 'Users',
    featured: true,
  },
  {
    id: 'wifi',
    title: 'Free High-Speed Wi-Fi',
    description: 'Stay connected with complimentary high-speed internet across the property.',
    icon: 'Wifi',
    featured: true,
  },
  {
    id: 'parking',
    title: 'On-Site Parking',
    description: 'Convenient, secure parking available for guests arriving by car.',
    icon: 'Car',
    featured: true,
  },
  {
    id: 'front-desk',
    title: '24×7 Front Desk',
    description: 'A warm, helpful front desk ready to assist at any hour.',
    icon: 'BellRing',
    featured: true,
  },
  {
    id: 'assistance',
    title: 'Daily Assistance',
    description: 'From local tips to travel help, our team is here throughout your stay.',
    icon: 'Headset',
  },
  {
    id: 'location',
    title: 'Convenient Locations',
    description: 'Centrally located branches close to what matters for work or leisure.',
    icon: 'MapPin',
  },
];
