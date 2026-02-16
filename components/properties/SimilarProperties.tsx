'use client';

import PropertyCard from './PropertyCard';
import SectionHeading from '@/components/ui/SectionHeading';
import { Property } from '@/types';

interface SimilarPropertiesProps {
  properties: Property[];
}

export default function SimilarProperties({ properties }: SimilarPropertiesProps) {
  if (properties.length === 0) return null;

  return (
    <section className="py-16 border-t border-border">
      <SectionHeading
        title="Similar Properties"
        subtitle="You might also like these stays"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {properties.map((property, i) => (
          <PropertyCard key={property.id} property={property} index={i} />
        ))}
      </div>
    </section>
  );
}
