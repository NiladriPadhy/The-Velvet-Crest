import { MapPin, ExternalLink } from 'lucide-react';
import type { Branch } from '@/lib/types';

/** Embedded map when available, otherwise a styled external map link fallback. */
export function MapBlock({ branch }: { branch: Branch }) {
  if (branch.mapEmbedUrl) {
    return (
      <div className="overflow-hidden rounded-xl2 ring-1 ring-crest-sand/70">
        <iframe
          src={branch.mapEmbedUrl}
          title={`Map of The Velvet Crest ${branch.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[220px] w-full border-0"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <a
      href={branch.mapLink}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between gap-3 rounded-xl2 bg-crest-sand/30 px-5 py-4 text-sm font-medium text-crest-plum ring-1 ring-crest-sand/70 transition-colors hover:bg-crest-sand/50"
    >
      <span className="inline-flex items-center gap-2">
        <MapPin className="h-4 w-4 text-crest-gold" />
        View {branch.name} on the map
      </span>
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
