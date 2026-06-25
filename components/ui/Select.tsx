import { forwardRef } from 'react';
import { cn } from '@/lib/cn';

const controlClasses =
  'w-full appearance-none rounded-lg border border-crest-ink/15 bg-white px-4 py-3 text-sm ' +
  'text-crest-ink transition-colors duration-200 focus:border-crest-gold ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crest-gold/40 ' +
  'aria-[invalid=true]:border-crest-wine ' +
  "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%236F6A61%22 stroke-width=%222%22><path d=%22M4 6l4 4 4-4%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10";

export const Select = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(function Select({ className, children, ...props }, ref) {
  return (
    <select ref={ref} className={cn(controlClasses, className)} {...props}>
      {children}
    </select>
  );
});
