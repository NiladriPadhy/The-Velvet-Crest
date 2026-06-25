'use client';

import { useSearchParams } from 'next/navigation';
import { Phone, Mail, ShieldCheck, Clock } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';
import { siteConfig } from '@/data/site';

const trust = [
  { icon: ShieldCheck, label: 'No payment required to enquire' },
  { icon: Clock, label: 'Front desk responds 24×7' },
];

export function EnquiryPageContent() {
  const params = useSearchParams();
  const room = params.get('room') ?? undefined;
  const branch = params.get('branch') ?? undefined;

  return (
    <Container className="grid grid-cols-1 gap-12 pt-32 pb-section lg:grid-cols-[1fr_1.1fr]">
      {/* Intro / trust column */}
      <div>
        <span className="eyebrow">Book Now · Enquiry</span>
        <h1 className="mt-3 text-display-lg text-crest-ink">Reserve your stay</h1>
        <p className="mt-4 max-w-prose text-crest-stone">
          Share your dates and room preference and our front desk will confirm availability and the
          best available rate. It only takes a minute — and there&apos;s no payment to enquire.
        </p>

        <ul className="mt-8 flex flex-col gap-4">
          {trust.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm text-crest-charcoal">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-crest-gold/15 text-crest-plum">
                <Icon className="h-4 w-4" />
              </span>
              {label}
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-xl2 bg-white p-6 shadow-soft ring-1 ring-crest-sand/70">
          <h2 className="text-sm font-semibold uppercase tracking-eyebrow text-crest-gold">
            Prefer to talk?
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <a
              href={`tel:${siteConfig.primaryPhone.replace(/\s/g, '')}`}
              className="flex items-center gap-3 text-crest-charcoal transition-colors hover:text-crest-plum"
            >
              <Phone className="h-4 w-4 text-crest-gold" />
              {siteConfig.primaryPhone}
            </a>
            {siteConfig.email && (
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-crest-charcoal transition-colors hover:text-crest-plum"
              >
                <Mail className="h-4 w-4 text-crest-gold" />
                {siteConfig.email}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Form column */}
      <div className="rounded-xl2 bg-crest-mist p-6 shadow-soft ring-1 ring-crest-sand/70 sm:p-8">
        <EnquiryForm defaultRoomType={room} defaultBranch={branch} sourcePage="/enquiry" />
      </div>
    </Container>
  );
}
