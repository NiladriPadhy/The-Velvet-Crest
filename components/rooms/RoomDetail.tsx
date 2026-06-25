'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Check, Users, BedDouble, Phone, UserPlus } from 'lucide-react';
import type { Room } from '@/lib/types';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { siteConfig } from '@/data/site';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

export function RoomDetail({ room }: { room: Room }) {
  const { openEnquiry } = useEnquiry();
  const image = room.images[0];

  return (
    <article className="pt-24">
      {/* Hero image */}
      <div className="relative aspect-[16/9] max-h-[60vh] w-full overflow-hidden sm:aspect-[21/9]">
        <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-crest-ink/70 to-transparent" />
        <Container className="absolute inset-x-0 bottom-0 pb-8">
          <span className="text-xs font-semibold uppercase tracking-eyebrow text-crest-gold-soft">
            {room.tier}
          </span>
          <h1 className="mt-2 text-display-lg text-crest-cream">{room.name}</h1>
        </Container>
      </div>

      <Container className="grid grid-cols-1 gap-12 py-section lg:grid-cols-[1.5fr_1fr]">
        {/* Description + features */}
        <div>
          <div className="flex flex-wrap gap-3 text-sm text-crest-stone">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-crest-gold" /> {room.occupancy.adults} adults +{' '}
              {room.occupancy.children} {room.occupancy.children === 1 ? 'child' : 'children'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-crest-gold" /> {room.occupancy.bed}
            </span>
            {room.pricePositioning && <Badge tone="gold">{room.pricePositioning}</Badge>}
          </div>

          {room.extraGuestNote && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-crest-gold/10 px-4 py-2.5 text-sm text-crest-charcoal ring-1 ring-crest-gold/30">
              <UserPlus className="h-4 w-4 shrink-0 text-crest-plum" aria-hidden="true" />
              {room.extraGuestNote}
            </p>
          )}

          <p className="mt-6 max-w-prose text-lg leading-relaxed text-crest-charcoal">
            {room.longDescription}
          </p>

          <h2 className="mt-10 text-2xl text-crest-ink">Room features</h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {room.features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm text-crest-charcoal">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-crest-gold/15 text-crest-plum">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link href="/rooms" className="text-sm font-medium text-crest-plum link-underline">
              ← Back to all rooms
            </Link>
          </div>
        </div>

        {/* Booking aside */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-xl2 bg-white p-6 shadow-soft ring-1 ring-crest-sand/70">
            <h2 className="text-xl text-crest-ink">Reserve the {room.name}</h2>
            <p className="mt-2 text-sm text-crest-stone">
              Enquire now — no payment required. Our front desk confirms availability and your best
              rate.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button variant="gold" size="lg" onClick={() => openEnquiry({ roomType: room.name })}>
                {room.ctaLabel ?? 'Book Now'}
              </Button>
              <Button
                as="a"
                href={`tel:${siteConfig.primaryPhone.replace(/\s/g, '')}`}
                variant="secondary"
                size="lg"
              >
                <Phone className="h-4 w-4" /> {siteConfig.primaryPhone}
              </Button>
            </div>
          </div>
        </aside>
      </Container>
    </article>
  );
}
