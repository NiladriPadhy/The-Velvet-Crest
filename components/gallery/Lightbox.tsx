'use client';

import { useEffect, useCallback } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage } from '@/lib/types';

interface LightboxProps {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/** Accessible image lightbox with keyboard navigation and scroll lock. */
export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const reduce = useReducedMotion();
  const open = index !== null;

  const go = useCallback(
    (dir: number) => {
      if (index === null) return;
      const next = (index + dir + images.length) % images.length;
      onNavigate(next);
    },
    [index, images.length, onNavigate],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose, go]);

  const current = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-crest-ink/90 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery viewer"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full text-crest-cream/80 transition-colors hover:bg-crest-cream/10 hover:text-crest-cream"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-crest-cream/80 transition-colors hover:bg-crest-cream/10 hover:text-crest-cream sm:left-6"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          <motion.figure
            key={current.id}
            className="relative max-h-[85vh] w-full max-w-4xl"
            initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
          >
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="mx-auto max-h-[85vh] w-auto rounded-lg object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-crest-cream/70">
              {current.alt}
            </figcaption>
          </motion.figure>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-crest-cream/80 transition-colors hover:bg-crest-cream/10 hover:text-crest-cream sm:right-6"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
