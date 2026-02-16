'use client';

import { useState, useMemo } from 'react';
import { properties } from '@/data/properties';
import PropertyCard from '@/components/properties/PropertyCard';
import FilterBar from '@/components/properties/FilterBar';
import SectionHeading from '@/components/ui/SectionHeading';
import { Home } from 'lucide-react';

const defaultFilters = {
  suburb: 'All',
  type: 'All Types',
  bedrooms: 'Any',
  priceMin: 0,
  priceMax: 1000000,
};

export default function PropertyGrid() {
  const [filters, setFilters] = useState(defaultFilters);
  const [visibleCount, setVisibleCount] = useState(9);

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      if (filters.suburb !== 'All' && p.suburb !== filters.suburb) return false;
      if (filters.type !== 'All Types' && p.type !== filters.type) return false;
      if (filters.bedrooms !== 'Any') {
        const bedroomFilter = filters.bedrooms === '4+' ? 4 : parseInt(filters.bedrooms);
        if (filters.bedrooms === '4+') {
          if (p.bedrooms < bedroomFilter) return false;
        } else {
          if (p.bedrooms !== bedroomFilter) return false;
        }
      }
      if (p.pricePerNight > filters.priceMax) return false;
      return true;
    });
  }, [filters]);

  const handleFilterChange = (key: string, value: string | number) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setVisibleCount(9);
  };

  const handleReset = () => {
    setFilters(defaultFilters);
    setVisibleCount(9);
  };

  const visibleProperties = filteredProperties.slice(0, visibleCount);

  return (
    <>
      <FilterBar filters={filters} onFilterChange={handleFilterChange} onReset={handleReset} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredProperties.length === 0 ? (
          <div className="text-center py-20">
            <Home size={48} className="mx-auto text-text-muted mb-4" />
            <h3 className="font-heading text-xl font-semibold text-text mb-2">No properties found</h3>
            <p className="text-text-secondary">Try adjusting your filters to see more results.</p>
          </div>
        ) : (
          <>
            <p className="text-text-secondary text-sm mb-6">
              Showing {visibleProperties.length} of {filteredProperties.length} properties
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {visibleProperties.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>

            {visibleCount < filteredProperties.length && (
              <div className="text-center mt-12">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="px-8 py-3 bg-primary text-text-inverse rounded-xl font-medium hover:bg-primary-light transition-all duration-300 active:scale-[0.97] cursor-pointer"
                >
                  Load More Properties
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
