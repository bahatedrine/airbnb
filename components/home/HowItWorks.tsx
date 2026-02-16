'use client';

import { Search, CalendarCheck, Sparkles } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';

const steps = [
  {
    icon: Search,
    title: 'Search',
    description: 'Browse our curated collection of premium properties across Kampala\'s finest neighborhoods.',
    step: '01',
  },
  {
    icon: CalendarCheck,
    title: 'Book',
    description: 'Choose your dates, select your perfect stay, and book instantly with secure Mobile Money or card payments.',
    step: '02',
  },
  {
    icon: Sparkles,
    title: 'Enjoy',
    description: 'Arrive at your luxury home away from home. We handle everything so you can focus on enjoying your stay.',
    step: '03',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How It Works"
          subtitle="Book your perfect stay in three simple steps"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-border" />

          {steps.map((step, i) => (
            <ScrollReveal key={step.title} delay={i * 0.15}>
              <div className="text-center relative">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center relative z-10">
                  <step.icon size={28} className="text-primary" />
                </div>
                <span className="text-xs font-bold text-primary tracking-widest uppercase mb-2 block">
                  Step {step.step}
                </span>
                <h3 className="font-heading text-xl font-bold text-text mb-3">
                  {step.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
