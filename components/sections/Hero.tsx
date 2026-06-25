'use client';

import { ChevronRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

export function Hero() {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Background image (LCP) — responsive picture with a tiny mobile source */}
      <div className="absolute inset-0">
        <picture>
          <source media="(max-width: 768px)" srcSet="/images/hero/hero-primary-mobile.webp" />
          <img
            src="/images/hero/hero-primary.webp"
            alt="The Velvet Crest premium hotel with a softly lit poolside courtyard at dusk"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-crest-ink/70 via-crest-ink/45 to-crest-ink/80" />
        <div className="absolute inset-0 bg-grain opacity-40" />
      </div>

      {/* Content — CSS entrance (paints immediately, no JS gating → fast LCP) */}
      <div className="container-crest relative z-10 pt-28 pb-16">
        <div
          className="animate-rise flex items-center gap-2 text-crest-gold-soft"
          style={{ animationDelay: '0.05s' }}
        >
          <span className="flex" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-crest-gold text-crest-gold" />
            ))}
          </span>
          <span className="text-sm font-medium text-crest-cream/80">
            Loved by families, couples &amp; business travellers
          </span>
        </div>

        <h1
          className="animate-rise mt-6 max-w-3xl text-display-xl text-crest-cream"
          style={{ animationDelay: '0.15s' }}
        >
          Where every stay feels handcrafted.
        </h1>

        <p
          className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-crest-cream/85"
          style={{ animationDelay: '0.25s' }}
        >
          Refined kingsize rooms, attentive round-the-clock room service and a warm welcome at every
          branch. Discover comfort, elevated — at The Velvet Crest.
        </p>

        <div
          className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          style={{ animationDelay: '0.35s' }}
        >
          <Button variant="gold" size="lg" onClick={() => openEnquiry()}>
            Book Now
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button as="a" href="/rooms" variant="ghost" size="lg" className="ring-1 ring-crest-cream/30">
            Explore our rooms
          </Button>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 animate-fade-in"
        style={{ animationDelay: '1s' }}
        aria-hidden="true"
      >
        <span className="text-xs uppercase tracking-eyebrow text-crest-cream/60">Scroll</span>
      </div>
    </section>
  );
}
