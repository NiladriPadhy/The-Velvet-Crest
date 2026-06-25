import type { GalleryImage } from '@/lib/types';

/**
 * Curated gallery imagery (real, local, high-resolution). Each entry needs
 * descriptive alt text and intrinsic dimensions to prevent layout shift.
 * Replace files at the referenced paths to swap photos.
 */
export const gallery: GalleryImage[] = [
  {
    id: 'g01',
    src: '/images/gallery/gallery-01.jpg',
    alt: 'Elegant Velvet Crest room with a plush double bed and warm bedside lighting',
    category: 'room',
    width: 1200,
    height: 900,
    featured: true,
  },
  {
    id: 'g02',
    src: '/images/gallery/gallery-02.jpg',
    alt: 'Private balcony with loungers overlooking distant hills at golden hour',
    category: 'experience',
    width: 1200,
    height: 900,
    featured: true,
  },
  {
    id: 'g03',
    src: '/images/gallery/gallery-03.jpg',
    alt: 'Sunlit corner room with a comfortable bed and floor-to-ceiling windows',
    category: 'room',
    width: 1200,
    height: 1500,
    featured: true,
  },
  {
    id: 'g04',
    src: '/images/gallery/gallery-04.jpg',
    alt: 'Poolside deck with parasols and sun loungers by calm blue water',
    category: 'experience',
    width: 1200,
    height: 900,
    featured: true,
  },
  {
    id: 'g05',
    src: '/images/gallery/gallery-05.jpg',
    alt: 'Bright twin-bed room with crisp white linen and a contemporary headboard',
    category: 'room',
    width: 1200,
    height: 900,
    featured: true,
  },
  {
    id: 'g06',
    src: '/images/gallery/gallery-06.jpg',
    alt: 'Warm wood-toned room with layered bedding and soft ambient lighting',
    category: 'room',
    width: 1200,
    height: 1500,
    featured: true,
  },
  {
    id: 'g07',
    src: '/images/gallery/gallery-07.jpg',
    alt: 'Cosy suite interior with a writing desk and golden evening light',
    category: 'room',
    width: 1200,
    height: 900,
  },
  {
    id: 'g08',
    src: '/images/gallery/gallery-08.jpg',
    alt: 'Tranquil poolside terrace framed by palms at sunset',
    category: 'exterior',
    width: 1200,
    height: 900,
  },
  {
    id: 'g09',
    src: '/images/gallery/gallery-09.jpg',
    alt: 'Stylish lounge-style room with feature stone wall and warm lamplight',
    category: 'lobby',
    width: 1200,
    height: 900,
  },
];
