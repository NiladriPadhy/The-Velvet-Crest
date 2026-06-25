import type { Metadata } from 'next';
import { testimonials } from '@/data/testimonials';
import { buildMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { Section } from '@/components/layout/Section';
import { AboutIntro } from '@/components/sections/AboutIntro';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTAStrip } from '@/components/sections/CTAStrip';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description:
    'The Velvet Crest pairs calm, well-kept kingsize rooms with attentive 24/7 room service across convenient branches. Learn about our room-service-first approach to comfortable stays.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="A warmer way to stay"
        description="Comfortable rooms, attentive room service and genuinely helpful people — that's The Velvet Crest."
        image={{
          src: '/images/about/about-lobby.jpg',
          alt: 'The Velvet Crest poolside courtyard surrounded by lush gardens',
        }}
      />
      <Section aria-label="About The Velvet Crest">
        <AboutIntro variant="page" />
      </Section>
      <Section className="bg-white" aria-label="Guest stories">
        <Testimonials items={testimonials} />
      </Section>
      <CTAStrip />
    </>
  );
}
