'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ContactForm from '@/components/shared/ContactForm';
import MapEmbed from '@/components/shared/MapEmbed';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Location',
    details: ['Plot 23, Luthuli Avenue', 'Bugolobi, Kampala, Uganda', '(Near Village Mall & Total Petrol Station)'],
  },
  {
    icon: Phone,
    title: 'Phone',
    details: ['+256 740 585 696'],
    href: 'tel:+256740585696',
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['kampalaelitestays@gmail.com'],
    href: 'mailto:kampalaelitestays@gmail.com',
  },
];

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function ContactPageClient() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Header */}
      <div className="bg-bg-secondary border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <ScrollReveal>
            <nav className="text-sm text-text-muted mb-4">
              <span>Home</span>
              <span className="mx-2">/</span>
              <span className="text-text">Contact</span>
            </nav>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-text tracking-tight mb-3">
              Get in Touch
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              Have a question or need help with a booking? We&apos;d love to hear from you.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((info, i) => (
              <ScrollReveal key={info.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-bg-card border border-border rounded-2xl p-6 text-center hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <info.icon size={26} className="text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-text mb-3">{info.title}</h3>
                  {info.details.map((line, j) => (
                    <p key={j} className="text-text-secondary text-sm">
                      {info.href && j === 0 ? (
                        <a href={info.href} className="hover:text-primary transition-colors">
                          {line}
                        </a>
                      ) : (
                        line
                      )}
                    </p>
                  ))}
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Business Hours */}
          <ScrollReveal>
            <div className="bg-bg-elevated border border-border rounded-2xl p-6 md:p-8 mb-16 max-w-2xl mx-auto text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                <Clock size={24} className="text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-text mb-3">Business Hours</h3>
              <div className="space-y-2 text-text-secondary text-sm">
                <p>Monday – Saturday: 8:00 AM – 8:00 PM</p>
                <p>Sunday: 10:00 AM – 5:00 PM</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Form + Map Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ScrollReveal>
              <h2 className="font-heading text-2xl font-bold text-text mb-6">Send Us a Message</h2>
              <ContactForm />
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h2 className="font-heading text-2xl font-bold text-text mb-6">Find Us</h2>
              <MapEmbed />
            </ScrollReveal>
          </div>

          {/* Social Links */}
          <ScrollReveal>
            <div className="text-center mt-16">
              <h3 className="font-heading text-lg font-semibold text-text mb-4">Follow Us</h3>
              <div className="flex items-center justify-center gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-bg-elevated border border-border hover:bg-primary hover:text-text-inverse hover:border-primary transition-all duration-300"
                  >
                    <s.icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
