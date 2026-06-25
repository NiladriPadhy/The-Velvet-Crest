'use client';

import { motion } from 'framer-motion';
import type { Room } from '@/lib/types';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RoomCard } from '@/components/rooms/RoomCard';
import { staggerContainer, revealViewport } from '@/lib/motion';

interface RoomShowcaseProps {
  rooms: Room[];
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}

export function RoomShowcase({
  rooms,
  eyebrow = 'Our Rooms',
  title = 'Kingsize comfort for every kind of stay',
  description = 'Three thoughtfully designed room types — from easy essentials to our signature suite — each with attentive 24/7 room service.',
  className,
}: RoomShowcaseProps) {
  return (
    <Container className={className}>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      <motion.div
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </motion.div>
    </Container>
  );
}
