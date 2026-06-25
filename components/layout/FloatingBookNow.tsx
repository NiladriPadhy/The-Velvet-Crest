'use client';

import { useEffect, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

/**
 * Persistent mobile Book Now action. Appears after a little scroll so the hero
 * CTA leads first, then stays reachable on every page (conversion safety net).
 */
export function FloatingBookNow() {
  const { openEnquiry } = useEnquiry();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => openEnquiry()}
      className={cnVisible(visible)}
    >
      <CalendarCheck className="h-5 w-5" aria-hidden="true" />
      Book Now
    </button>
  );
}

function cnVisible(visible: boolean): string {
  return [
    'fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-crest-gold',
    'px-5 py-3 text-sm font-semibold text-crest-ink shadow-gold transition-all duration-300 ease-crest',
    'hover:bg-crest-gold-soft lg:hidden',
    visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
  ].join(' ');
}
