'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CreditCard,
  Headphones,
  Zap,
  UserCheck,
  Plane,
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const features = [
  {
    icon: ShieldCheck,
    title: 'Verified Properties',
    description: 'Every property is personally inspected and verified to meet our premium standards.',
    span: 'md:col-span-2',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Pay easily via Mobile Money (MTN, Airtel) or international card payments.',
    span: '',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our dedicated team is always available to assist you throughout your stay.',
    span: '',
  },
  {
    icon: Zap,
    title: 'Instant Booking',
    description: 'Book your stay in seconds with our streamlined booking process.',
    span: 'md:col-span-2',
  },
  {
    icon: UserCheck,
    title: 'Professional Hosts',
    description: 'All our hosts are vetted professionals committed to exceptional hospitality.',
    span: '',
  },
  {
    icon: Plane,
    title: 'Airport Pickup',
    description: 'Arrive stress-free with our optional airport transfer service from Entebbe.',
    span: '',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Why Choose Us"
          subtitle="Everything you need for a perfect stay in Kampala"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`p-6 rounded-2xl bg-bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 ${feature.span}`}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon size={24} className="text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-text mb-2">
                {feature.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
