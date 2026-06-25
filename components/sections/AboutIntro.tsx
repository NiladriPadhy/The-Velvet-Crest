'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { fadeInUp, staggerContainer, revealViewport } from '@/lib/motion';
import { useEnquiry } from '@/components/enquiry/EnquiryProvider';

interface AboutIntroProps {
  /** Reserved for future layout variants; currently presentational only. */
  variant?: 'home' | 'page';
}

const stats = [
  { value: '3', label: 'Welcoming branches' },
  { value: '24/7', label: 'Room service' },
  { value: '3', label: 'Room types' },
];

export function AboutIntro(props: AboutIntroProps = {}) {
  void props;
  const { openEnquiry } = useEnquiry();

  return (
    <Container>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Images */}
        <motion.div
          className="relative"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={revealViewport}
        >
          <motion.div
            variants={fadeInUp}
            className="relative aspect-[4/5] overflow-hidden rounded-xl2 shadow-soft"
          >
            <Image
              src="/images/about/about-detail.jpg"
              alt="The Velvet Crest building exterior framed by tropical greenery"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="absolute -bottom-8 -right-2 hidden aspect-square w-40 overflow-hidden rounded-xl2 shadow-lift ring-4 ring-crest-mist sm:block lg:w-48"
          >
            <Image
              src="/images/about/about-lobby.jpg"
              alt="A serene Velvet Crest poolside courtyard surrounded by gardens"
              fill
              sizes="200px"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Copy */}
        <div>
          <SectionHeading
            eyebrow="About The Velvet Crest"
            title="Comfortable stays, crafted with care"
            description="The Velvet Crest was built on a simple idea: a great stay should feel personal. We pair calm, well-kept kingsize rooms with genuinely attentive, round-the-clock room service — so whether you're travelling for work, with family, or simply for a change of scene, everything just feels easy."
          />
          <p className="mt-4 max-w-prose text-crest-stone">
            No crowded restaurants to navigate, no fuss — just clean rooms, warm service and helpful
            people, in convenient locations across the country.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse rounded-xl2 bg-white p-4 text-center shadow-soft ring-1 ring-crest-sand/70">
                <dt className="mt-1 text-xs text-crest-stone">{s.label}</dt>
                <dd className="font-display text-3xl text-crest-plum">{s.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button variant="gold" onClick={() => openEnquiry()}>
              Book your stay
            </Button>
            <Button as="a" href="/about" variant="secondary">
              Our story
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
}
