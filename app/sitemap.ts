import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';
import { rooms } from '@/data/rooms';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes = ['', '/about', '/rooms', '/amenities', '/gallery', '/branches', '/contact', '/enquiry'];

  const routes: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/enquiry' || path === '/rooms' ? 0.9 : 0.7,
  }));

  const roomRoutes: MetadataRoute.Sitemap = rooms.map((room) => ({
    url: `${base}/rooms/${room.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...routes, ...roomRoutes];
}
