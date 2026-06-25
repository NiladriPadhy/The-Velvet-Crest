import type { Metadata } from 'next';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-section text-center">
      <span className="eyebrow">Error 404</span>
      <h1 className="mt-3 text-display-lg text-crest-ink">This page has checked out</h1>
      <p className="mt-4 max-w-md text-crest-stone">
        The page you&apos;re looking for isn&apos;t here. Let&apos;s get you back to a comfortable
        stay.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button as="a" href="/" variant="primary">
          Return home
        </Button>
        <Button as="a" href="/rooms" variant="secondary">
          Explore rooms
        </Button>
      </div>
    </Container>
  );
}
