'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/lib/types';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeInUp, staggerContainer, revealViewport } from '@/lib/motion';

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <Container>
      <SectionHeading
        eyebrow="Guest stories"
        title="Loved by the people who stay with us"
        align="center"
      />
      <motion.div
        className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        {items.map((t) => (
          <motion.figure
            key={t.id}
            variants={fadeInUp}
            className="flex flex-col rounded-xl2 bg-white p-7 shadow-soft ring-1 ring-crest-sand/70"
          >
            <Quote className="h-7 w-7 text-crest-gold/60" aria-hidden="true" />
            {typeof t.rating === 'number' && (
              <div className="mt-4 flex" role="img" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-crest-gold text-crest-gold" aria-hidden="true" />
                ))}
              </div>
            )}
            <blockquote className="mt-4 flex-1 text-crest-charcoal">
              <p className="leading-relaxed">“{t.quote}”</p>
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <span className="font-semibold text-crest-ink">{t.author}</span>
              {t.location && <span className="text-crest-stone"> · {t.location}</span>}
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </Container>
  );
}
