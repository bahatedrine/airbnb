'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { neighborhoods } from '@/data/neighborhoods';

export default function NeighborhoodGrid() {
  return (
    <section className="py-20 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Browse by Neighborhood"
          subtitle="Discover premium properties across Kampala's most sought-after suburbs"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {neighborhoods.map((hood, i) => (
            <motion.div
              key={hood.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href="/properties" className="block group">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <Image
                    src={hood.image}
                    alt={`${hood.name} neighborhood in Kampala`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-heading text-xl font-bold text-white mb-1">
                      {hood.name}
                    </h3>
                    <p className="text-white/70 text-sm mb-2">{hood.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-xs">{hood.priceRange}</span>
                      <span className="flex items-center gap-1 text-white/80 text-xs font-medium group-hover:text-white transition-colors">
                        {hood.propertyCount} properties
                        <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
