'use client';

import { motion } from 'framer-motion';
import { amenityIcons } from '@/data/amenities';
import { CheckCircle } from 'lucide-react';

interface AmenitiesGridProps {
  amenities: string[];
}

export default function AmenitiesGrid({ amenities }: AmenitiesGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {amenities.map((amenity, i) => {
        const Icon = amenityIcons[amenity] || CheckCircle;
        return (
          <motion.div
            key={amenity}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 p-3 rounded-xl bg-bg-elevated"
          >
            <Icon size={18} className="text-primary shrink-0" />
            <span className="text-text text-sm">{amenity}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
