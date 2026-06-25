import type { Metadata } from 'next';
import { Phone, Mail, MapPin, ShieldCheck, Clock, BadgeCheck } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { branches } from '@/data/branches';
import { buildMetadata, organizationJsonLd, branchJsonLd } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';
import { MapBlock } from '@/components/branches/MapBlock';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with The Velvet Crest. Call us, email us, or send an enquiry. Find phone numbers, addresses and maps for our City Centre, Lakeside and Airport branches.',
  path: '/contact',
});

const trustSignals = [
  { icon: ShieldCheck, label: 'No payment required to enquire' },
  { icon: Clock, label: 'Front desk responds 24×7' },
  { icon: BadgeCheck, label: 'Real people, quick confirmations' },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd id="ld-contact" data={[organizationJsonLd(), ...branches.map((b) => branchJsonLd(b))]} />
      <PageHeader
        eyebrow="Contact Us"
        title="We're here to help you plan a perfect stay"
        description="Call, email, or send an enquiry and our team will get back to you quickly. No payment is ever required to enquire."
        image={{
          src: '/images/branches/lakeside.jpg',
          alt: 'The Velvet Crest Lakeside branch reflected in a calm infinity pool at dusk',
        }}
      />

      <Section aria-label="Contact details and enquiry form">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Details column */}
          <div>
            <SectionHeading
              eyebrow="Reach us directly"
              title="Talk to our team"
              description="Prefer to call or email? Use the details below, or send the enquiry form and we'll come to you."
            />

            <div className="mt-8 flex flex-col gap-4 rounded-xl2 bg-white p-6 shadow-soft ring-1 ring-crest-sand/70">
              <a
                href={`tel:${siteConfig.primaryPhone.replace(/\s/g, '')}`}
                className="flex items-center gap-3 text-crest-charcoal transition-colors hover:text-crest-plum"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-crest-gold/15 text-crest-plum">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-eyebrow text-crest-stone">Call</span>
                  {siteConfig.primaryPhone}
                </span>
              </a>
              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-crest-charcoal transition-colors hover:text-crest-plum"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-crest-gold/15 text-crest-plum">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-eyebrow text-crest-stone">Email</span>
                    {siteConfig.email}
                  </span>
                </a>
              )}
            </div>

            {/* Trust signals */}
            <ul className="mt-6 flex flex-col gap-3">
              {trustSignals.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 text-sm text-crest-charcoal">
                  <Icon className="h-4 w-4 text-crest-gold" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            {/* Branch contact blocks */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-1">
              {branches.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-xl2 bg-white p-5 shadow-soft ring-1 ring-crest-sand/70"
                >
                  <h3 className="text-base font-semibold text-crest-ink">
                    The Velvet Crest — {branch.name}
                  </h3>
                  <address className="mt-2 flex flex-col gap-1.5 not-italic text-sm text-crest-stone">
                    <span className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crest-gold" />
                      {branch.address.line1}
                      {branch.address.line2 ? `, ${branch.address.line2}` : ''}, {branch.address.city}
                    </span>
                    <a
                      href={`tel:${branch.phone.replace(/\s/g, '')}`}
                      className="flex items-center gap-2 transition-colors hover:text-crest-plum"
                    >
                      <Phone className="h-4 w-4 text-crest-gold" />
                      {branch.phone}
                    </a>
                  </address>
                </div>
              ))}
            </div>
          </div>

          {/* Form column */}
          <div className="rounded-xl2 bg-crest-mist p-6 shadow-soft ring-1 ring-crest-sand/70 sm:p-8 lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">Send an enquiry</span>
            <h2 className="mt-2 text-2xl text-crest-ink">Tell us about your stay</h2>
            <p className="mt-2 mb-6 text-sm text-crest-stone">
              Share your details and our front desk will confirm availability and the best rate.
            </p>
            <EnquiryForm sourcePage="/contact" />
          </div>
        </Container>
      </Section>

      {/* Maps */}
      <Section className="bg-white" aria-label="Find us on the map">
        <Container>
          <SectionHeading eyebrow="Find us" title="Our locations" align="center" />
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {branches.map((branch) => (
              <div key={branch.id} className="flex flex-col gap-3">
                <h3 className="text-lg text-crest-ink">{branch.name}</h3>
                <MapBlock branch={branch} />
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
