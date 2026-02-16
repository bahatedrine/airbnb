'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Bed, Bath, Wifi, Star, Zap, MapPin } from 'lucide-react';
import { Property } from '@/types';
import { formatCurrency } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Link href={`/properties/${property.slug}`} className="block">
        <div className="bg-bg-card rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
          {/* Image Carousel */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Swiper
              modules={[Pagination]}
              pagination={{ clickable: true }}
              className="w-full h-full"
              loop
            >
              {property.images.map((img, i) => (
                <SwiperSlide key={i}>
                  <Image
                    src={img}
                    alt={`${property.title} image ${i + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex gap-2">
              {property.instantBooking && (
                <Badge variant="accent">
                  <Zap size={12} /> Instant
                </Badge>
              )}
            </div>
            <div className="absolute top-3 right-3 z-10">
              <Badge variant="default">
                <Star size={12} className="fill-warning text-warning" />
                {property.hostRating}
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-heading font-semibold text-text text-lg leading-tight line-clamp-1">
                {property.title}
              </h3>
            </div>

            <div className="flex items-center gap-1 text-text-secondary text-sm mb-3">
              <MapPin size={14} className="text-primary shrink-0" />
              <span>{property.suburb}</span>
              <span className="text-text-muted mx-1">·</span>
              <span>{property.distanceFromCenter} from center</span>
            </div>

            <div className="flex items-center gap-4 text-text-secondary text-sm mb-4">
              <span className="flex items-center gap-1">
                <Bed size={14} /> {property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}
              </span>
              <span className="flex items-center gap-1">
                <Bath size={14} /> {property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}
              </span>
              {property.wifi && (
                <span className="flex items-center gap-1">
                  <Wifi size={14} /> WiFi
                </span>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border-light">
              <div>
                <span className="font-heading font-bold text-text text-lg">
                  {formatCurrency(property.pricePerNight)}
                </span>
                <span className="text-text-muted text-sm"> / night</span>
              </div>
              <span className="text-text-muted text-xs">
                {property.reviewCount} reviews
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
