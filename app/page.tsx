import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { CTAStrip } from '@/components/sections/CTAStrip';
import { Section } from '@/components/layout/Section';
import { AboutIntro } from '@/components/sections/AboutIntro';
import { RoomShowcase } from '@/components/sections/RoomShowcase';
import { AmenitiesGrid } from '@/components/sections/AmenitiesGrid';
import { GalleryGrid } from '@/components/sections/GalleryGrid';
import { BranchList } from '@/components/sections/BranchList';
import { Testimonials } from '@/components/sections/Testimonials';
import { rooms } from '@/data/rooms';
import { branches } from '@/data/branches';
import { amenities } from '@/data/amenities';
import { gallery } from '@/data/gallery';
import { testimonials } from '@/data/testimonials';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'The Velvet Crest',
  description:
    'The Velvet Crest — premium hotel stays with refined kingsize rooms and 24/7 room service. Explore NON AC, Deluxe AC and Suite AC rooms and enquire in seconds.',
  path: '/',
});

export default function HomePage() {
  const featuredGallery = gallery.filter((g) => g.featured).slice(0, 6);
  const featuredAmenities = amenities.filter((a) => a.featured).slice(0, 6);

  return (
    <>
      <Hero />

      <Section aria-label="About The Velvet Crest">
        <AboutIntro />
      </Section>

      <Section className="bg-white" aria-label="Our rooms">
        <RoomShowcase rooms={rooms} />
      </Section>

      <Section aria-label="Services and amenities">
        <AmenitiesGrid amenities={featuredAmenities} />
      </Section>

      <Section className="bg-white" aria-label="Gallery preview">
        <GalleryGrid images={featuredGallery} />
      </Section>

      <Section aria-label="Our branches">
        <BranchList branches={branches} />
      </Section>

      <Section className="bg-white" aria-label="Guest stories">
        <Testimonials items={testimonials} />
      </Section>

      <CTAStrip />
    </>
  );
}
