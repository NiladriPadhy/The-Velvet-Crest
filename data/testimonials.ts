import type { Testimonial } from '@/lib/types';

/** Demo guest testimonials (clearly replaceable trust content). */
export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'The Deluxe AC room was spotless and the room service was genuinely round-the-clock. It felt like a much pricier hotel.',
    author: 'Ananya R.',
    location: 'Bengaluru',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'We booked the suite for a family trip and the extra sitting area was perfect. The front desk could not have been more helpful.',
    author: 'Vikram & Meera',
    location: 'Udaipur',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Easy enquiry, quick confirmation call, and a comfortable stay near the airport. Exactly what I needed for a work trip.',
    author: 'Daniel F.',
    location: 'Hyderabad',
    rating: 5,
  },
];
