'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920"
          alt="Luxury apartment interior in Kampala"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm text-white/90 rounded-full text-sm font-medium border border-white/20">
            <MapPin size={14} />
            Premium Stays Across Kampala
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.1]"
        >
          Experience Luxury
          <br />
          <span className="text-[#D4A056]">Living in Kampala</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Premium furnished apartments & villas across Kampala&apos;s finest
          neighborhoods. Your perfect stay awaits.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-2 md:p-3">
            <div className="flex flex-col md:flex-row gap-2 md:gap-0">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 md:border-r border-white/20">
                <MapPin size={20} className="text-white/60 shrink-0" />
                <div className="text-left">
                  <p className="text-xs text-white/50 font-medium">Location</p>
                  <p className="text-white text-sm">All Neighborhoods</p>
                </div>
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 py-3 md:border-r border-white/20">
                <Calendar size={20} className="text-white/60 shrink-0" />
                <div className="text-left">
                  <p className="text-xs text-white/50 font-medium">Check In</p>
                  <p className="text-white text-sm">Select Date</p>
                </div>
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 py-3 md:border-r border-white/20">
                <Calendar size={20} className="text-white/60 shrink-0" />
                <div className="text-left">
                  <p className="text-xs text-white/50 font-medium">Check Out</p>
                  <p className="text-white text-sm">Select Date</p>
                </div>
              </div>
              <div className="flex-1 flex items-center gap-3 px-4 py-3">
                <Users size={20} className="text-white/60 shrink-0" />
                <div className="text-left">
                  <p className="text-xs text-white/50 font-medium">Guests</p>
                  <p className="text-white text-sm">2 Guests</p>
                </div>
              </div>
              <Link
                href="/properties"
                className="flex items-center justify-center gap-2 bg-[#D4A056] hover:bg-[#C17F3E] text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 active:scale-[0.97]"
              >
                <Search size={18} />
                <span>Search</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
