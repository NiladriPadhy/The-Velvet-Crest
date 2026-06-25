'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { GalleryImage } from '@/lib/types';
import { fadeInUp } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface GalleryItemProps {
  image: GalleryImage;
  onOpen: () => void;
  className?: string;
}

/** A single gallery thumbnail button that opens the lightbox. */
export function GalleryItem({ image, onOpen, className }: GalleryItemProps) {
  return (
    <motion.button
      type="button"
      variants={fadeInUp}
      onClick={onOpen}
      aria-label={`View image: ${image.alt}`}
      className={cn(
        'group relative block w-full overflow-hidden rounded-xl2 shadow-soft ring-1 ring-crest-sand/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crest-gold',
        className,
      )}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="h-full w-full object-cover transition-transform duration-700 ease-crest group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-crest-ink/0 transition-colors duration-300 group-hover:bg-crest-ink/15" />
    </motion.button>
  );
}
