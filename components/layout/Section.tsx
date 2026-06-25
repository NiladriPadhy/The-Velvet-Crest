'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { fadeInUp, revealViewport } from '@/lib/motion';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  /** When true, wraps content in a scroll-reveal animation. */
  reveal?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

/** Vertical-rhythm section wrapper with optional scroll reveal (reduced-motion aware). */
export function Section({
  children,
  id,
  className,
  reveal = true,
  ...aria
}: SectionProps) {
  const reduce = useReducedMotion();

  if (!reveal || reduce) {
    return (
      <section id={id} className={cn('py-section', className)} {...aria}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      className={cn('py-section', className)}
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={revealViewport}
      {...aria}
    >
      {children}
    </motion.section>
  );
}
