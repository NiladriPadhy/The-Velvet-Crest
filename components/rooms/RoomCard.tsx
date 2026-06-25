'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Users, BedDouble, ArrowRight, UserPlus } from 'lucide-react';
import type { Room } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { fadeInUp } from '@/lib/motion';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  const { openEnquiry } = useEnquiry();
  const reduce = useReducedMotion();
  const image = room.images[0];

  return (
    <motion.article
      variants={fadeInUp}
      className="group flex flex-col overflow-hidden rounded-xl2 bg-white shadow-soft ring-1 ring-crest-sand/70 transition-shadow duration-500 hover:shadow-lift"
    >
      <Link href={`/rooms/${room.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={
            'object-cover transition-transform duration-700 ease-crest' +
            (reduce ? '' : ' group-hover:scale-105')
          }
        />
        {room.pricePositioning && (
          <span className="absolute left-4 top-4 rounded-full bg-crest-ink/85 px-3 py-1 text-xs font-medium text-crest-cream backdrop-blur">
            {room.pricePositioning}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <span className="eyebrow">{room.tier}</span>
        <h3 className="mt-2 text-2xl text-crest-ink">
          <Link href={`/rooms/${room.slug}`} className="link-underline">
            {room.name}
          </Link>
        </h3>

        <div className="mt-3 flex flex-wrap gap-3 text-sm text-crest-stone">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-crest-gold" aria-hidden="true" />
            {room.occupancy.adults} adults + {room.occupancy.children}{' '}
            {room.occupancy.children === 1 ? 'child' : 'children'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4 text-crest-gold" aria-hidden="true" />
            {room.occupancy.bed}
          </span>
        </div>

        {room.extraGuestNote && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-crest-stone/90">
            <UserPlus className="h-3.5 w-3.5 shrink-0 text-crest-gold" aria-hidden="true" />
            {room.extraGuestNote}
          </p>
        )}

        <p className="mt-4 text-sm leading-relaxed text-crest-stone">{room.shortDescription}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {room.features.slice(0, 4).map((f) => (
            <Badge key={f} tone="gold">
              {f}
            </Badge>
          ))}
        </div>

        <div className="mt-7 flex items-center gap-3 pt-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => openEnquiry({ roomType: room.name })}
          >
            {room.ctaLabel ?? 'Book Now'}
          </Button>
          <Link
            href={`/rooms/${room.slug}`}
            className="inline-flex items-center gap-1 text-sm font-medium text-crest-plum link-underline"
          >
            Details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
