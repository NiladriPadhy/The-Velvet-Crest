import { cn } from '@/lib/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

/** Surface card with optional interactive hover affordance. */
export function Card({ children, className, interactive = false }: CardProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl2 bg-white shadow-soft ring-1 ring-crest-sand/70',
        interactive && 'transition-all duration-500 ease-crest hover:shadow-lift',
        className,
      )}
    >
      {children}
    </div>
  );
}
