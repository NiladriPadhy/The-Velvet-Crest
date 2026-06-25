'use client';

import { motion } from 'framer-motion';
import type { Branch } from '@/lib/types';
import { Container } from '@/components/layout/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BranchCard } from '@/components/branches/BranchCard';
import { staggerContainer, revealViewport } from '@/lib/motion';

interface BranchListProps {
  branches: Branch[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function BranchList({
  branches,
  eyebrow = 'Our Branches',
  title = 'Comfortably located, wherever you travel',
  description = 'Find The Velvet Crest across the city centre, by the lake and near the airport — each with the same warm service and round-the-clock front desk.',
}: BranchListProps) {
  return (
    <Container>
      <SectionHeading eyebrow={eyebrow} title={title} description={description} align="center" />
      <motion.div
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={revealViewport}
      >
        {branches.map((branch) => (
          <BranchCard key={branch.id} branch={branch} />
        ))}
      </motion.div>
    </Container>
  );
}
