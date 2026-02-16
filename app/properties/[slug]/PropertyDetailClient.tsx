'use client';

import { Share2, Heart, Bed, Bath, Wifi, Car, Shield, Users, MapPin, Zap, BadgeCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Property } from '@/types';
import { formatCurrency } from '@/lib/utils';
import ImageGallery from '@/components/properties/ImageGallery';
import BookingCard from '@/components/properties/BookingCard';
import AmenitiesGrid from '@/components/properties/AmenitiesGrid';
import ReviewSection from '@/components/properties/ReviewSection';
import SimilarProperties from '@/components/properties/SimilarProperties';
import Badge from '@/components/ui/Badge';
import Rating from '@/components/ui/Rating';
import ScrollReveal from '@/components/ui/ScrollReveal';

interface Props {
  property: Property;
  similar: Property[];
}

export default function PropertyDetailClient({ property, similar }: Props) {
  return (
    <div className="pt-16 md:pt-20 pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-text-muted mb-4 flex items-center gap-2">
          <Link href="/properties" className="flex items-center gap-1 hover:text-primary transition-colors">
            <ArrowLeft size={14} />
            Properties
          </Link>
          <span>/</span>
          <span className="text-text">{property.title}</span>
        </nav>

        {/* Image Gallery */}
        <ImageGallery images={property.images} title={property.title} />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mt-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h1 className="font-heading text-2xl md:text-3xl font-bold text-text mb-2">
                    {property.title}
                  </h1>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="flex items-center gap-1 text-text-secondary text-sm">
                      <MapPin size={14} className="text-primary" />
                      {property.suburb}, Kampala
                    </span>
                    <Rating rating={property.hostRating} />
                    <span className="text-text-muted text-sm">({property.reviewCount} reviews)</span>
                    {property.instantBooking && (
                      <Badge variant="accent">
                        <Zap size={12} /> Instant Booking
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-bg-elevated transition-colors cursor-pointer" aria-label="Share">
                    <Share2 size={16} className="text-text-secondary" />
                  </button>
                  <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-bg-elevated transition-colors cursor-pointer" aria-label="Save">
                    <Heart size={16} className="text-text-secondary" />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Quick Info */}
            <ScrollReveal>
              <div className="flex flex-wrap gap-4 py-4 border-y border-border">
                <span className="flex items-center gap-2 text-text-secondary text-sm">
                  <Bed size={16} className="text-primary" />
                  {property.bedrooms} Bedroom{property.bedrooms !== 1 ? 's' : ''}
                </span>
                <span className="flex items-center gap-2 text-text-secondary text-sm">
                  <Bath size={16} className="text-primary" />
                  {property.bathrooms} Bathroom{property.bathrooms !== 1 ? 's' : ''}
                </span>
                <span className="flex items-center gap-2 text-text-secondary text-sm">
                  <Users size={16} className="text-primary" />
                  Up to {property.maxGuests} Guests
                </span>
                {property.wifi && (
                  <span className="flex items-center gap-2 text-text-secondary text-sm">
                    <Wifi size={16} className="text-primary" />
                    Free WiFi
                  </span>
                )}
                {property.parking && (
                  <span className="flex items-center gap-2 text-text-secondary text-sm">
                    <Car size={16} className="text-primary" />
                    Parking
                  </span>
                )}
                <span className="flex items-center gap-2 text-text-secondary text-sm">
                  <Shield size={16} className="text-primary" />
                  {property.securityLevel} Security
                </span>
              </div>
            </ScrollReveal>

            {/* Description */}
            <ScrollReveal>
              <div>
                <h2 className="font-heading text-xl font-bold text-text mb-3">About This Property</h2>
                <p className="text-text-secondary leading-relaxed">{property.description}</p>
              </div>
            </ScrollReveal>

            {/* Amenities */}
            <ScrollReveal>
              <div>
                <h2 className="font-heading text-xl font-bold text-text mb-4">Amenities</h2>
                <AmenitiesGrid amenities={property.amenities} />
              </div>
            </ScrollReveal>

            {/* Location */}
            <ScrollReveal>
              <div>
                <h2 className="font-heading text-xl font-bold text-text mb-3">Location</h2>
                <div className="flex items-center gap-4 mb-4 text-text-secondary text-sm">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} className="text-primary" />
                    {property.suburb}, Kampala, Uganda
                  </span>
                  <span>{property.distanceFromCenter} from city center</span>
                </div>
                <div className="w-full h-[300px] rounded-2xl overflow-hidden border border-border">
                  <iframe
                    src={`https://maps.google.com/maps?q=${property.suburb},Kampala,Uganda&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title={`${property.suburb} location`}
                  />
                </div>
              </div>
            </ScrollReveal>

            {/* Host Info */}
            <ScrollReveal>
              <div className="flex items-center gap-4 p-6 bg-bg-secondary rounded-2xl border border-border">
                <div className="relative w-14 h-14 rounded-full overflow-hidden">
                  <Image
                    src="https://i.pravatar.cc/200?img=12"
                    alt="Host"
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-heading font-semibold text-text">Hosted by Elite Stays</span>
                    <BadgeCheck size={16} className="text-primary" />
                  </div>
                  <p className="text-text-secondary text-sm">
                    Superhost · 98% response rate · Typically replies within 1 hour
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Reviews */}
            <div>
              <h2 className="font-heading text-xl font-bold text-text mb-4">Reviews</h2>
              <ReviewSection rating={property.hostRating} reviewCount={property.reviewCount} />
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <BookingCard
              propertySlug={property.slug}
              pricePerNight={property.pricePerNight}
              maxGuests={property.maxGuests}
              hostRating={property.hostRating}
              reviewCount={property.reviewCount}
            />
          </div>
        </div>

        {/* Similar Properties */}
        <SimilarProperties properties={similar} />
      </div>
    </div>
  );
}
