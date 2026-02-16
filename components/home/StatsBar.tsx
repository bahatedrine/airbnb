'use client';

import { Building2, MapPin, Users, Star } from 'lucide-react';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import ScrollReveal from '@/components/ui/ScrollReveal';

const stats = [
  { icon: Building2, value: 500, suffix: '+', label: 'Premium Properties' },
  { icon: MapPin, value: 15, suffix: '+', label: 'Neighborhoods' },
  { icon: Users, value: 10000, suffix: '+', label: 'Happy Guests' },
  { icon: Star, value: 4.9, suffix: '', label: 'Average Rating', isDecimal: true },
];

export default function StatsBar() {
  return (
    <section className="py-16 bg-bg-secondary border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon size={24} className="text-primary" />
                </div>
                <div className="font-heading text-3xl md:text-4xl font-bold text-text mb-1">
                  {stat.isDecimal ? (
                    <span>4.9</span>
                  ) : (
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  )}
                </div>
                <p className="text-text-secondary text-sm">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
