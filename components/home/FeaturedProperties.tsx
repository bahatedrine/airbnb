'use client';

import SectionHeading from '@/components/ui/SectionHeading';
import PropertyCard from '@/components/properties/PropertyCard';
import { getFeaturedProperties } from '@/data/properties';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function FeaturedProperties() {
  const featured = getFeaturedProperties();

  return (
    <section className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Properties"
          subtitle="Hand-picked luxury stays across Kampala's finest neighborhoods"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featured.slice(0, 6).map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-text-inverse rounded-xl font-medium hover:bg-primary-light transition-all duration-300 active:scale-[0.97]"
          >
            View All Properties
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
