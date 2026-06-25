import type { Metadata } from 'next';
import { rooms } from '@/data/rooms';
import { buildMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { Section } from '@/components/layout/Section';
import { RoomShowcase } from '@/components/sections/RoomShowcase';
import { CTAStrip } from '@/components/sections/CTAStrip';

export const metadata: Metadata = buildMetadata({
  title: 'Rooms',
  description:
    'Explore The Velvet Crest room types — Kingsize NON AC, Kingsize Deluxe AC and Kingsize Suite AC. Premium kingsize comfort with 24/7 room service. Enquire to book.',
  path: '/rooms',
});

export default function RoomsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Stay in comfort"
        title="Rooms designed around a restful stay"
        description="Every Velvet Crest room features a plush kingsize bed with fresh linen, thoughtful touches and attentive round-the-clock room service. Choose the comfort level that suits you."
        image={{
          src: '/images/rooms/suite-ac.jpg',
          alt: 'A refined Velvet Crest suite with warm lighting and a separate sitting area',
        }}
      />
      <Section aria-label="Room types">
        <RoomShowcase
          rooms={rooms}
          eyebrow="Three ways to stay"
          title="Find your perfect room"
          description="From easy essentials to our signature suite — all with 24/7 room service and daily housekeeping."
        />
      </Section>
      <CTAStrip
        heading="Not sure which room is right?"
        description="Tell us about your stay and our front desk will recommend the best room and rate for your dates."
      />
    </>
  );
}
