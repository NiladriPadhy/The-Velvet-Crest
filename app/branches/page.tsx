import type { Metadata } from 'next';
import { branches } from '@/data/branches';
import { buildMetadata, branchJsonLd } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BranchList } from '@/components/sections/BranchList';
import { MapBlock } from '@/components/branches/MapBlock';
import { CTAStrip } from '@/components/sections/CTAStrip';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Branches & Locations',
  description:
    'Find The Velvet Crest across multiple branches — City Centre, Lakeside and Airport. View addresses, phone numbers and maps, and enquire about your preferred location.',
  path: '/branches',
});

export default function BranchesPage() {
  return (
    <>
      <JsonLd id="ld-branches" data={branches.map((b) => branchJsonLd(b))} />
      <PageHeader
        eyebrow="Branches & Locations"
        title="Find your nearest Velvet Crest"
        description="Three welcoming locations, one standard of comfort. Browse our branches, get directions, and enquire about the one that suits your trip."
        image={{
          src: '/images/branches/city-centre.jpg',
          alt: 'The Velvet Crest City Centre branch with a landscaped courtyard',
        }}
      />

      <Section aria-label="Branch directory">
        <BranchList
          branches={branches}
          eyebrow="All locations"
          title="Browse our branches"
          description="Each branch offers the same kingsize comfort, 24/7 room service and a round-the-clock front desk."
        />
      </Section>

      <Section className="bg-white" aria-label="Branch maps">
        <Container>
          <SectionHeading
            eyebrow="On the map"
            title="Getting here is easy"
            description="Tap any map for directions, or call the branch directly to plan your arrival."
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {branches.map((branch) => (
              <div key={branch.id} className="flex flex-col gap-4">
                <h3 className="text-lg text-crest-ink">The Velvet Crest — {branch.name}</h3>
                <MapBlock branch={branch} />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTAStrip
        heading="Ready to book your preferred branch?"
        description="Choose your location and dates, and our front desk will confirm availability right away."
      />
    </>
  );
}
