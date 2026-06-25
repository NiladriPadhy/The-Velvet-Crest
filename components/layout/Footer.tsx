'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { footerNav } from '@/data/navigation';
import { branches } from '@/data/branches';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

function SocialIcon({ name }: { name: string }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': true,
  } as const;
  if (name === 'Instagram') {
    return (
      <svg {...common}>
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.5.4 1.1.4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.5.2-1.1.4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.5-.4-1.1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.5-.2 1.1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-.9 0-1.4.2-1.7.3-.4.2-.7.4-1 .7-.3.3-.5.6-.7 1-.1.3-.3.8-.3 1.7-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c0 .9.2 1.4.3 1.7.2.4.4.7.7 1 .3.3.6.5 1 .7.3.1.8.3 1.7.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c.9 0 1.4-.2 1.7-.3.4-.2.7-.4 1-.7.3-.3.5-.6.7-1 .1-.3.3-.8.3-1.7.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c0-.9-.2-1.4-.3-1.7-.2-.4-.4-.7-.7-1-.3-.3-.6-.5-1-.7-.3-.1-.8-.3-1.7-.3-1.2-.1-1.6-.1-4.7-.1Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Zm6.3-8.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z" />
      </svg>
    );
  }
  if (name === 'Facebook') {
    return (
      <svg {...common}>
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12Z" />
      </svg>
    );
  }
  // WhatsApp / fallback
  return (
    <svg {...common}>
      <path d="M.1 24l1.7-6.2A11.9 11.9 0 1 1 12 24a11.9 11.9 0 0 1-5.7-1.5L.1 24Zm6.6-3.9.4.2a9.9 9.9 0 0 0 5 1.4 9.9 9.9 0 1 0-9.9-9.9c0 1.8.5 3.5 1.4 5l.3.4-1 3.7 3.8-.8ZM17.4 14c-.1-.2-.5-.3-1-.6-.5-.2-2.8-1.4-3.3-1.5-.4-.2-.7-.2-1 .2-.3.5-1.1 1.4-1.3 1.6-.2.3-.5.3-.9.1-.5-.2-2-.7-3.8-2.3-1.4-1.2-2.3-2.8-2.6-3.2-.3-.5 0-.7.2-.9l.6-.8c.2-.2.3-.4.4-.7.1-.2.1-.5 0-.7-.1-.2-1-2.4-1.4-3.3-.3-.8-.7-.7-1-.7h-.8c-.3 0-.7.1-1.1.5-.4.5-1.5 1.4-1.5 3.5s1.5 4.1 1.8 4.4c.2.3 3 4.6 7.3 6.4 1 .5 1.8.7 2.5.9 1 .3 1.9.3 2.7.2.8-.1 2.5-1 2.9-2 .3-1 .3-1.8.2-2Z" />
    </svg>
  );
}

export function Footer() {
  const { openEnquiry } = useEnquiry();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-crest-ink text-crest-cream">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand + CTA */}
          <div>
            <span className="font-display text-2xl font-semibold">The Velvet Crest</span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-crest-cream/70">
              {siteConfig.description}
            </p>
            <div className="mt-6">
              <Button variant="gold" onClick={() => openEnquiry()}>
                Book your stay
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {siteConfig.socials?.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-crest-cream/20 transition-colors hover:bg-crest-cream/10 hover:text-crest-gold-soft"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-crest-gold-soft">
              Explore
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-crest-cream/75 transition-colors hover:text-crest-gold-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-crest-gold-soft">
              Contact
            </h2>
            <ul className="mt-5 flex flex-col gap-4 text-sm text-crest-cream/75">
              <li>
                <a
                  href={`tel:${siteConfig.primaryPhone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 transition-colors hover:text-crest-gold-soft"
                >
                  <Phone className="h-4 w-4 text-crest-gold" />
                  {siteConfig.primaryPhone}
                </a>
              </li>
              {siteConfig.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 transition-colors hover:text-crest-gold-soft"
                  >
                    <Mail className="h-4 w-4 text-crest-gold" />
                    {siteConfig.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crest-gold" />
                <span>
                  {branches.length} branches across India — City Centre, Lakeside &amp; Airport.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-crest-cream/15 pt-6 text-xs text-crest-cream/50 sm:flex-row">
          <p>© {year} The Velvet Crest. All rights reserved.</p>
          <p>Crafted for comfortable, room-service-first stays.</p>
        </div>
      </Container>
    </footer>
  );
}
