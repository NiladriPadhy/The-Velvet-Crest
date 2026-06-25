'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';

// Lazy-load the modal (react-hook-form + zod) so it stays out of the initial
// bundle — it only loads the first time a visitor opens the enquiry form.
const EnquiryModal = dynamic(
  () => import('@/components/enquiry/EnquiryModal').then((m) => m.EnquiryModal),
  { ssr: false },
);

interface EnquiryPrefill {
  roomType?: string;
  branch?: string;
}

interface EnquiryContextValue {
  openEnquiry: (prefill?: EnquiryPrefill) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/**
 * Provides a global enquiry modal that any component can open with optional
 * room/branch pre-selection via `useEnquiry().openEnquiry({ roomType, branch })`.
 */
export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [prefill, setPrefill] = useState<EnquiryPrefill>({});

  const openEnquiry = useCallback((next?: EnquiryPrefill) => {
    setPrefill(next ?? {});
    setMounted(true);
    setOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openEnquiry, closeEnquiry }), [openEnquiry, closeEnquiry]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      {mounted && (
        <EnquiryModal
          open={open}
          onClose={closeEnquiry}
          defaultRoomType={prefill.roomType}
          defaultBranch={prefill.branch}
        />
      )}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return ctx;
}
