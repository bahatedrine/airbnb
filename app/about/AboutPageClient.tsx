'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Globe,
  CreditCard,
  ShieldCheck,
  Headphones,
  ArrowRight,
  Building2,
  Users,
  MapPin,
  Award,
} from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const pillars = [
  {
    icon: Globe,
    title: 'Seamless Online Booking',
    description: 'Book your stay from anywhere in the world with our intuitive platform. Instant confirmation, no hassle.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Pay conveniently with Mobile Money (MTN & Airtel) or international card payments. Your money is always safe.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Properties',
    description: 'Every property is personally inspected and verified to meet international hospitality standards.',
  },
  {
    icon: Headphones,
    title: 'Professional Support',
    description: 'Our dedicated customer support team is available 24/7 to assist you throughout your stay.',
  },
];

const stats = [
  { icon: Building2, value: 500, suffix: '+', label: 'Properties Managed' },
  { icon: Users, value: 10000, suffix: '+', label: 'Happy Guests' },
  { icon: MapPin, value: 15, suffix: '+', label: 'Neighborhoods' },
  { icon: Award, value: 5, suffix: '+', label: 'Years of Service' },
];

const team = [
  { name: 'Denis Omilo', role: 'Founder & CEO', image: 'https://i.pravatar.cc/300?img=12' },
  { name: 'Arnold Kazibwe', role: 'Head of Operations', image: 'https://i.pravatar.cc/300?img=25' },
  { name: 'Gelilian Nasaka', role: 'Property Manager', image: 'https://i.pravatar.cc/300?img=15' },
  { name: 'Haula Nankya', role: 'Customer Experience', image: 'https://i.pravatar.cc/300?img=23' },
];

export default function AboutPageClient() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920"
            alt="Kampala skyline"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/70" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-4"
          >
            About Kampala Elite Stays
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/70 text-lg max-w-xl mx-auto"
          >
            Redefining short-term rentals in Uganda&apos;s capital city
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text text-center mb-8">
              Our Story
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed text-center">
              Kampala Elite Stays was founded with a mission to redefine short-term rentals in
              Uganda&apos;s capital city. We provide premium, secure, and fully serviced homes
              across Kampala&apos;s most sought-after suburbs. From the diplomatic streets of
              Kololo to the scenic hills of Muyenga, we carefully select and manage properties
              that meet international hospitality standards.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="What We Offer"
            subtitle="Four pillars that define the Kampala Elite Stays experience"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, i) => (
              <ScrollReveal key={pillar.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-bg-card border border-border rounded-2xl p-6 text-center h-full hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <pillar.icon size={28} className="text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-text mb-2">{pillar.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{pillar.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 bg-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text mb-6">
              Our Mission
            </h2>
            <p className="text-text-secondary text-xl leading-relaxed italic">
              &ldquo;We believe that whether you&apos;re visiting for business, relocation, or
              vacation — your stay should feel effortless, secure, and luxurious.&rdquo;
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon size={26} className="text-primary" />
                  </div>
                  <div className="font-heading text-3xl md:text-4xl font-bold text-text mb-1">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-text-secondary text-sm">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Meet Our Team"
            subtitle="The passionate people behind Kampala Elite Stays"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-heading font-semibold text-text">{member.name}</h3>
                    <p className="text-text-secondary text-sm">{member.role}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-text mb-6">
              Start Your Premium Stay Today
            </h2>
            <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
              Browse our collection of luxury properties and find your perfect home away from home in Kampala.
            </p>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-text-inverse rounded-xl font-medium hover:bg-primary-light transition-all duration-300 active:scale-[0.97]"
            >
              Browse Properties
              <ArrowRight size={18} />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
