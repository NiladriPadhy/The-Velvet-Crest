import type { Variants } from 'framer-motion';

/**
 * Shared Framer Motion variants for consistent, tasteful motion across the site.
 *
 * Components should pair these with `useReducedMotion()` at the call site (or rely
 * on the global `prefers-reduced-motion` CSS safety net in globals.css). Reveal
 * variants are designed to be used with `whileInView` + `viewport={{ once: true }}`.
 */

const easeCrest: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: easeCrest } },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeCrest } },
};

export const fadeInUpSm: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeCrest } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: easeCrest } },
};

/** Parent container that staggers its children's reveal. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

export const staggerContainerFast: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

/** Subtle hover lift for cards/images. */
export const hoverLift = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: 0.35, ease: easeCrest } },
};

/** Common viewport config for scroll reveals. */
export const revealViewport = { once: true, margin: '0px 0px -10% 0px' } as const;
