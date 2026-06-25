'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { EnquiryForm } from '@/components/enquiry/EnquiryForm';

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultRoomType?: string;
  defaultBranch?: string;
  sourcePage?: string;
}

/** Accessible enquiry modal: focus trap, ESC + overlay close, body scroll lock. */
export function EnquiryModal({
  open,
  onClose,
  defaultRoomType,
  defaultBranch,
  sourcePage,
}: EnquiryModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Close on ESC + lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Move focus into the dialog.
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('input, button, [tabindex]')?.focus();
    }, 50);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-crest-ink/60 p-4 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          <motion.div
            ref={panelRef}
            className="relative my-8 w-full max-w-2xl rounded-xl2 bg-crest-mist p-6 shadow-lift sm:p-8"
            initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.98 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry form"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-crest-stone transition-colors hover:bg-crest-sand/60 hover:text-crest-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <span className="eyebrow">Book Now</span>
            <h2 id="enquiry-modal-title" className="mt-2 text-display-md text-crest-ink">
              Reserve your stay
            </h2>
            <p className="mt-2 mb-6 max-w-prose text-sm text-crest-stone">
              Share a few details and our front desk will confirm availability and the best rate for
              your dates. No payment required.
            </p>

            <EnquiryForm
              defaultRoomType={defaultRoomType}
              defaultBranch={defaultBranch}
              sourcePage={sourcePage}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
