'use client';

import { ChevronRight, Phone } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/data/site';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

interface CTAStripProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

/** Full-width conversion band with a primary Book Now action. */
export function CTAStrip({
  eyebrow = 'Ready when you are',
  heading = 'Reserve your stay at The Velvet Crest',
  description = 'Tell us your dates and room preference — our front desk confirms availability and the best rate. No payment needed to enquire.',
}: CTAStripProps) {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="relative overflow-hidden bg-crest-plum text-crest-cream">
      <div className="absolute inset-0 bg-grain opacity-30" aria-hidden="true" />
      <Container className="relative py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-eyebrow text-crest-gold-soft">
              {eyebrow}
            </span>
            <h2 className="mt-3 text-display-md text-crest-cream">{heading}</h2>
            <p className="mt-4 text-crest-cream/80">{description}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="gold" size="lg" onClick={() => openEnquiry()}>
              Book Now
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              as="a"
              href={`tel:${siteConfig.primaryPhone.replace(/\s/g, '')}`}
              variant="ghost"
              size="lg"
              className="ring-1 ring-crest-cream/30"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
