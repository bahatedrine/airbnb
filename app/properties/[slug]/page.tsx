import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { properties, getPropertyBySlug, getSimilarProperties } from '@/data/properties';
import PropertyDetailClient from './PropertyDetailClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return { title: 'Property Not Found' };

  return {
    title: `${property.title} — Kampala Elite Stays`,
    description: property.description.slice(0, 160),
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 160),
      images: [{ url: property.images[0] }],
    },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const similar = getSimilarProperties(property);

  return <PropertyDetailClient property={property} similar={similar} />;
}
