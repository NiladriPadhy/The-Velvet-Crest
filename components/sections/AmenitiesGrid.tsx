'use client';

import { motion } from 'framer-motion';
import {
  ConciergeBell,
  Sparkles,
  Snowflake,
  Users,
  Wifi,
  Car,
  BellRing,
  Headset,
  MapPin,
  type LucideIcon,
} from 'lucide-react';
import type { Amenity } from '@/lib/types';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { fadeInUp, staggerContainer, revealViewport } from '@/lib/motion';

const icons: Record<string, LucideIcon> = {
  ConciergeBell,
  Sparkles,
  Snowflake,
  Users,
  Wifi,
  Car,
  BellRing,
  Headset,
  MapPin,
};

interface AmenitiesGridProps {
  amenities: Amenity[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function AmenitiesGrid({
  amenities,
  eyebrow = 'Services & Amenities',
  title = 'Thoughtful comfort, room-service first',
  description = 'We keep our focus on what makes a stay genuinely easy — attentive in-room service, spotless rooms and helpful people, around the clock.',
}: AmenitiesGridProps) {
  return (
    <Container>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      <motion.ul
        className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        {amenities.map((a) => {
          const Icon = icons[a.icon] ?? ConciergeBell;
          return (
            <motion.li
              key={a.id}
              variants={fadeInUp}
              className="flex gap-4 rounded-xl2 bg-white p-6 shadow-soft ring-1 ring-crest-sand/70 transition-shadow duration-300 hover:shadow-lift"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-crest-gold/15 text-crest-plum">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg text-crest-ink">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-crest-stone">{a.description}</p>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </Container>
  );
}
