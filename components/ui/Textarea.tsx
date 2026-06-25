import { forwardRef } from 'react';
import { cn } from '@/lib/cn';

const controlClasses =
  'w-full rounded-lg border border-crest-ink/15 bg-white px-4 py-3 text-sm text-crest-ink ' +
  'placeholder:text-crest-stone/60 transition-colors duration-200 resize-y min-h-[120px] ' +
  'focus:border-crest-gold focus-visible:outline-none focus-visible:ring-2 ' +
  'focus-visible:ring-crest-gold/40 aria-[invalid=true]:border-crest-wine';

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(function Textarea({ className, ...props }, ref) {
  return <textarea ref={ref} className={cn(controlClasses, className)} {...props} />;
});
