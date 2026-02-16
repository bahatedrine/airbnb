import type { Metadata } from 'next';
import PropertyGrid from '@/components/properties/PropertyGrid';
import ScrollReveal from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Properties — Kampala Elite Stays',
  description: 'Browse our curated collection of premium furnished apartments and villas across Kampala, Uganda.',
};

export default function PropertiesPage() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Header */}
      <div className="bg-bg-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ScrollReveal>
            <nav className="text-sm text-text-muted mb-4">
              <span>Home</span>
              <span className="mx-2">/</span>
              <span className="text-text">Properties</span>
            </nav>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-text tracking-tight mb-3">
              Explore Our Properties
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              Discover premium furnished apartments, villas, and executive homes across Kampala&apos;s finest neighborhoods.
            </p>
          </ScrollReveal>
        </div>
      </div>

      <PropertyGrid />
    </div>
  );
}
