import { Suspense } from 'react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { EnquiryPageContent } from '@/components/enquiry/EnquiryPageContent';

export const metadata: Metadata = buildMetadata({
  title: 'Book Now & Enquiry',
  description:
    'Enquire about your stay at The Velvet Crest. Choose your room type and preferred branch, share your dates, and our front desk will confirm availability. No payment required.',
  path: '/enquiry',
});

export default function EnquiryPage() {
  return (
    <Suspense fallback={null}>
      <EnquiryPageContent />
    </Suspense>
  );
}
