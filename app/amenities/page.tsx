import type { Metadata } from 'next';
import { amenities } from '@/data/amenities';
import { buildMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { Section } from '@/components/layout/Section';
import { AmenitiesGrid } from '@/components/sections/AmenitiesGrid';
import { CTAStrip } from '@/components/sections/CTAStrip';

export const metadata: Metadata = buildMetadata({
  title: 'Amenities & Services',
  description:
    'Room-service-first amenities at The Velvet Crest: 24/7 room service, daily housekeeping, AC and non-AC rooms, free Wi-Fi, parking, family-friendly stays and a 24×7 front desk.',
  path: '/amenities',
});

export default function AmenitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services & Amenities"
        title="Everything you need for an easy stay"
        description="We focus on the essentials done well — attentive in-room service, spotless rooms and helpful people, around the clock."
        image={{
          src: '/images/gallery/gallery-04.jpg',
          alt: 'A tranquil poolside deck with loungers at The Velvet Crest',
        }}
      />
      <Section aria-label="Amenities and services">
        <AmenitiesGrid amenities={amenities} />
      </Section>
      <CTAStrip
        heading="Have a special request?"
        description="Tell us what would make your stay perfect — early check-in, extra bedding or anything else — when you enquire."
      />
    </>
  );
}
