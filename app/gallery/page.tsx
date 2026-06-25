import type { Metadata } from 'next';
import { gallery } from '@/data/gallery';
import { buildMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { Section } from '@/components/layout/Section';
import { GalleryGrid } from '@/components/sections/GalleryGrid';
import { CTAStrip } from '@/components/sections/CTAStrip';

export const metadata: Metadata = buildMetadata({
  title: 'Gallery',
  description:
    'A visual tour of The Velvet Crest — premium kingsize rooms, suites, poolside terraces and welcoming spaces across our branches.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="See yourself here"
        description="Browse our rooms, suites and surroundings — then enquire to make one of them yours."
        image={{
          src: '/images/gallery/gallery-02.jpg',
          alt: 'A private balcony at golden hour overlooking the hills',
        }}
      />
      <Section aria-label="Photo gallery">
        <GalleryGrid images={gallery} showHeading={false} />
      </Section>
      <CTAStrip />
    </>
  );
}
