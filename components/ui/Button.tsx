import Link from 'next/link';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost' | 'gold';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-body font-semibold ' +
  'tracking-wide transition-all duration-300 ease-crest focus-visible:outline-none ' +
  'disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary:
    'bg-crest-ink text-crest-cream hover:bg-crest-plum hover:shadow-lift',
  gold: 'bg-crest-gold text-crest-ink hover:bg-crest-gold-soft hover:shadow-gold',
  secondary:
    'border border-crest-ink/20 bg-transparent text-crest-ink hover:border-crest-gold hover:text-crest-plum',
  ghost: 'bg-transparent text-crest-cream hover:text-crest-gold-soft',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-sm',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    as?: 'button';
  };

type ButtonAsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps | 'href'> & {
    as: 'a';
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/** Polymorphic button: renders a styled <button> or a Next <Link>/<a>. */
export function Button(props: ButtonProps) {
  const classes = cn(
    base,
    variants[props.variant ?? 'primary'],
    sizes[props.size ?? 'md'],
    props.className,
  );

  if (props.as === 'a') {
    // Strip non-DOM props (including `as`) so they never reach the anchor/Link.
    const { as: _as, href, external, variant: _v, size: _s, className: _c, children, ...rest } =
      props;
    void _as;
    void _v;
    void _s;
    void _c;
    const isExternal =
      external ||
      href.startsWith('http') ||
      href.startsWith('tel:') ||
      href.startsWith('mailto:');

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { as: _as, variant: _v, size: _s, className: _c, children, ...rest } = props;
  void _as;
  void _v;
  void _s;
  void _c;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
