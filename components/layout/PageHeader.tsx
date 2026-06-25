import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { cn } from '@/lib/cn';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: { src: string; alt: string };
  align?: 'left' | 'center';
}

/** Consistent inner-page header band with optional background image. */
export function PageHeader({
  eyebrow,
  title,
  description,
  image,
  align = 'left',
}: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-crest-ink text-crest-cream">
      {image && (
        <div className="absolute inset-0">
          <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-crest-ink/80 via-crest-ink/65 to-crest-ink/85" />
        </div>
      )}
      <div className="absolute inset-0 bg-grain opacity-30" aria-hidden="true" />
      <Container
        className={cn(
          'relative flex flex-col gap-4 pt-32 pb-16 sm:pt-40 sm:pb-20',
          align === 'center' ? 'items-center text-center' : 'items-start',
        )}
      >
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-eyebrow text-crest-gold-soft">
            {eyebrow}
          </span>
        )}
        <h1 className="max-w-3xl text-display-lg text-crest-cream">{title}</h1>
        {description && (
          <p className="max-w-2xl text-lg leading-relaxed text-crest-cream/80">{description}</p>
        )}
      </Container>
    </header>
  );
}
