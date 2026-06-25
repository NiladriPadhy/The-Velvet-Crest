import type { NavItem } from '@/lib/types';

/**
 * Primary navigation. Exactly one item is marked `isPrimaryCta` (the Book Now /
 * Enquiry action), which the Navbar renders as the prominent button.
 */
export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Amenities', href: '/amenities' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Branches', href: '/branches' },
  { label: 'Contact', href: '/contact' },
  { label: 'Book Now', href: '/enquiry', isPrimaryCta: true },
];

/** Footer quick links (primary CTA excluded; rendered separately). */
export const footerNav: NavItem[] = mainNav.filter((item) => !item.isPrimaryCta);
