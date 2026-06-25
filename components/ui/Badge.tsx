import { cn } from '@/lib/cn';

interface BadgeProps {
  children: React.ReactNode;
  tone?: 'gold' | 'ink' | 'outline';
  className?: string;
}

/** Small feature/label pill. */
export function Badge({ children, tone = 'outline', className }: BadgeProps) {
  const tones = {
    gold: 'bg-crest-gold/15 text-crest-plum',
    ink: 'bg-crest-ink text-crest-cream',
    outline: 'border border-crest-ink/15 text-crest-stone',
  } as const;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
