'use client';

import { useState } from 'react';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const suburbs = [
  'All', 'Kololo', 'Nakasero', 'Muyenga', 'Ntinda', 'Kiwatule', 'Lubowa',
  'Bugolobi', 'Naguru', 'Bukoto', 'Kisaasi', 'Naalya', 'Kyanja', 'Buziga', 'Mbuya', 'Kansanga',
];

const propertyTypes = [
  'All Types', 'Luxury Apartment', 'Executive Suite', 'Hilltop Villa', 'Modern Apartment',
  'Cozy Flat', 'Gated Villa', 'Executive Home', 'Diplomatic Home', 'Studio Apartment',
  'Family Apartment', 'Budget Apartment', 'Lake View Villa', 'Luxury Residence', 'Penthouse',
];

const bedroomOptions = ['Any', '1', '2', '3', '4+'];

interface FilterBarProps {
  filters: {
    suburb: string;
    type: string;
    bedrooms: string;
    priceMin: number;
    priceMax: number;
  };
  onFilterChange: (key: string, value: string | number) => void;
  onReset: () => void;
}

export default function FilterBar({ filters, onFilterChange, onReset }: FilterBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeCount = [
    filters.suburb !== 'All',
    filters.type !== 'All Types',
    filters.bedrooms !== 'Any',
    filters.priceMin > 0 || filters.priceMax < 1000000,
  ].filter(Boolean).length;

  const filterContent = (
    <div className="flex flex-col lg:flex-row lg:items-end gap-4">
      <div className="flex-1">
        <label className="text-xs font-medium text-text-muted mb-1 block">Neighborhood</label>
        <select
          value={filters.suburb}
          onChange={(e) => onFilterChange('suburb', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-bg-card text-text text-sm outline-none focus:border-primary transition-colors cursor-pointer"
        >
          {suburbs.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label className="text-xs font-medium text-text-muted mb-1 block">Property Type</label>
        <select
          value={filters.type}
          onChange={(e) => onFilterChange('type', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl border border-border bg-bg-card text-text text-sm outline-none focus:border-primary transition-colors cursor-pointer"
        >
          {propertyTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="flex-1">
        <label className="text-xs font-medium text-text-muted mb-1 block">Bedrooms</label>
        <div className="flex gap-1">
          {bedroomOptions.map((b) => (
            <button
              key={b}
              onClick={() => onFilterChange('bedrooms', b)}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                filters.bedrooms === b
                  ? 'bg-primary text-text-inverse'
                  : 'bg-bg-elevated text-text-secondary hover:bg-border'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1">
        <label className="text-xs font-medium text-text-muted mb-1 block">
          Max Price: UGX {filters.priceMax.toLocaleString()}
        </label>
        <input
          type="range"
          min={0}
          max={1000000}
          step={50000}
          value={filters.priceMax}
          onChange={(e) => onFilterChange('priceMax', parseInt(e.target.value))}
          className="w-full accent-[var(--primary)]"
        />
      </div>

      {activeCount > 0 && (
        <button
          onClick={onReset}
          className="flex items-center gap-1 px-4 py-2.5 text-sm font-medium text-text-muted hover:text-text transition-colors cursor-pointer"
        >
          <X size={14} />
          Clear
        </button>
      )}
    </div>
  );

  return (
    <div className="sticky top-16 md:top-20 z-30 bg-bg/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-bg-elevated text-text text-sm font-medium w-full justify-between cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <SlidersHorizontal size={16} />
            Filters
            {activeCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-primary text-text-inverse text-xs flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </span>
          <ChevronDown size={16} className={`transition-transform ${mobileOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Mobile Filters */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden mt-4"
            >
              {filterContent}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop Filters */}
        <div className="hidden lg:block">{filterContent}</div>
      </div>
    </div>
  );
}
