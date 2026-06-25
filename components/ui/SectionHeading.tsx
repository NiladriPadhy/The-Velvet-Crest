import { cn } from '@/lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  id?: string;
}

/** Consistent eyebrow + heading + description block used across sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  as: Heading = 'h2',
  className,
  id,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center mx-auto max-w-2xl' : 'items-start',
        className,
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading
        id={id}
        className={cn(
          'text-display-md',
          tone === 'light' ? 'text-crest-cream' : 'text-crest-ink',
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            'max-w-prose text-base leading-relaxed sm:text-lg',
            tone === 'light' ? 'text-crest-cream/80' : 'text-crest-stone',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
