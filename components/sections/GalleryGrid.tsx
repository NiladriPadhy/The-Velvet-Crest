'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { GalleryImage } from '@/lib/types';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GalleryItem } from '@/components/gallery/GalleryItem';
import { Lightbox } from '@/components/gallery/Lightbox';
import { staggerContainerFast, revealViewport } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface GalleryGridProps {
  images: GalleryImage[];
  eyebrow?: string;
  title?: string;
  description?: string;
  showHeading?: boolean;
}

export function GalleryGrid({
  images,
  eyebrow = 'Gallery',
  title = 'A look inside The Velvet Crest',
  description = 'Rooms, suites and quiet corners — a glimpse of the comfort that awaits your stay.',
  showHeading = true,
}: GalleryGridProps) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <Container>
      {showHeading && (
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      )}
      <motion.div
        className={cn('grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-5', showHeading && 'mt-12')}
        variants={staggerContainerFast}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        {images.map((image, i) => (
          <GalleryItem
            key={image.id}
            image={image}
            onOpen={() => setIndex(i)}
            className={cn(
              // Create rhythm: make some featured items span two rows.
              image.height > image.width ? 'row-span-2' : '',
            )}
          />
        ))}
      </motion.div>

      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onNavigate={setIndex} />
    </Container>
  );
}
