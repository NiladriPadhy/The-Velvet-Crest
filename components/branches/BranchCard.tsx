'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import type { Branch } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { fadeInUp } from '@/lib/motion';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

export function BranchCard({ branch }: { branch: Branch }) {
  const { openEnquiry } = useEnquiry();
  const tel = branch.phone.replace(/\s/g, '');
  const { address } = branch;

  return (
    <motion.article
      variants={fadeInUp}
      className="flex flex-col overflow-hidden rounded-xl2 bg-white shadow-soft ring-1 ring-crest-sand/70"
    >
      {branch.image && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={branch.image.src}
            alt={branch.image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
          <span className="absolute left-4 top-4 rounded-full bg-crest-ink/85 px-3 py-1 text-xs font-medium text-crest-cream backdrop-blur">
            {branch.name}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl text-crest-ink">The Velvet Crest — {branch.name}</h3>

        <address className="mt-4 flex flex-col gap-3 not-italic text-sm text-crest-stone">
          <span className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crest-gold" />
            <span>
              {address.line1}
              {address.line2 ? `, ${address.line2}` : ''}, {address.city}
              {address.state ? `, ${address.state}` : ''} {address.postalCode}
            </span>
          </span>
          <a
            href={`tel:${tel}`}
            className="flex items-center gap-3 transition-colors hover:text-crest-plum"
          >
            <Phone className="h-4 w-4 text-crest-gold" />
            {branch.phone}
          </a>
          {branch.hours && (
            <span className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-crest-gold" />
              {branch.hours}
            </span>
          )}
        </address>

        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
          <Button
            variant="primary"
            size="sm"
            onClick={() => openEnquiry({ branch: branch.name })}
            className="flex-1"
          >
            {branch.ctaLabel ?? 'Enquire'}
          </Button>
          <Button as="a" href={branch.mapLink} external variant="secondary" size="sm" className="flex-1">
            <ExternalLink className="h-4 w-4" /> Map
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
