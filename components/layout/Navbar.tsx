'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { mainNav } from '@/data/navigation';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const links = mainNav.filter((i) => !i.isPrimaryCta);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || menuOpen
          ? 'bg-crest-mist/95 shadow-soft backdrop-blur'
          : 'bg-transparent',
      )}
    >
      <nav className="container-crest flex h-16 items-center justify-between gap-4 sm:h-20" aria-label="Primary">
        <Link href="/" className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display text-xl font-semibold tracking-tight sm:text-2xl',
              scrolled || menuOpen ? 'text-crest-ink' : 'text-crest-cream',
            )}
          >
            The Velvet Crest
          </span>
          <span
            className={cn(
              'text-[0.6rem] uppercase tracking-eyebrow',
              scrolled || menuOpen ? 'text-crest-gold' : 'text-crest-gold-soft',
            )}
          >
            Premium Hotels
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'link-underline text-sm font-medium transition-colors',
                    scrolled
                      ? active
                        ? 'text-crest-plum'
                        : 'text-crest-charcoal hover:text-crest-plum'
                      : active
                        ? 'text-crest-gold-soft'
                        : 'text-crest-cream/90 hover:text-crest-gold-soft',
                  )}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li>
            <Button variant="gold" size="sm" onClick={() => openEnquiry()}>
              Book Now
            </Button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-full lg:hidden',
            scrolled || menuOpen ? 'text-crest-ink' : 'text-crest-cream',
          )}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-crest-sand/60 bg-crest-mist lg:hidden">
          <ul className="container-crest flex flex-col py-4">
            {links.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      'block rounded-lg px-2 py-3 text-base font-medium',
                      active ? 'text-crest-plum' : 'text-crest-charcoal',
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2 px-2">
              <Button
                variant="gold"
                className="w-full"
                onClick={() => {
                  setMenuOpen(false);
                  openEnquiry();
                }}
              >
                Book Now
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
