import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { rooms, getRoomBySlug } from '@/data/rooms';
import { buildMetadata } from '@/lib/seo';
import { RoomDetail } from '@/components/rooms/RoomDetail';

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return buildMetadata({ title: 'Room', path: '/rooms' });
  return buildMetadata({
    title: room.name,
    description: room.shortDescription,
    path: `/rooms/${room.slug}`,
    ogImage: room.images[0]?.src,
  });
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();
  return <RoomDetail room={room} />;
}
