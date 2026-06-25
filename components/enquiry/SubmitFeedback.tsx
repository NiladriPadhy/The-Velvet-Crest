import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

interface SubmitFeedbackProps {
  state: SubmitState;
  error?: string;
  className?: string;
}

/** Visual feedback for the enquiry form submission lifecycle. */
export function SubmitFeedback({ state, error, className }: SubmitFeedbackProps) {
  if (state === 'idle') return null;

  if (state === 'success') {
    return (
      <div
        role="status"
        className={cn(
          'flex items-start gap-3 rounded-lg bg-crest-gold/10 p-4 text-sm text-crest-ink ring-1 ring-crest-gold/30',
          className,
        )}
      >
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-crest-gold" aria-hidden="true" />
        <div>
          <p className="font-semibold">Thank you — your enquiry is on its way.</p>
          <p className="mt-1 text-crest-stone">
            Our front desk will reach out shortly to confirm availability and details.
          </p>
        </div>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div
        role="alert"
        className={cn(
          'flex items-start gap-3 rounded-lg bg-crest-wine/10 p-4 text-sm text-crest-ink ring-1 ring-crest-wine/30',
          className,
        )}
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-crest-wine" aria-hidden="true" />
        <div>
          <p className="font-semibold">We couldn&apos;t send your enquiry.</p>
          <p className="mt-1 text-crest-stone">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      className={cn('flex items-center gap-2 text-sm text-crest-stone', className)}
    >
      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      Sending your enquiry…
    </div>
  );
}
