import Link from 'next/link';
import { Crown, MapPin, Phone, Mail, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

const neighborhoodLinks = [
  'Kololo', 'Nakasero', 'Muyenga', 'Ntinda', 'Bugolobi', 'Naguru', 'Buziga', 'Lubowa',
];

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Crown size={24} className="text-primary" />
              <span className="font-heading text-lg font-bold text-text">
                Kampala<span className="text-primary">Elite</span>Stays
              </span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              Premium short-term rental platform for luxury properties across Kampala, Uganda.
              Experience the finest stays in the Pearl of Africa.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-bg-elevated border border-border hover:bg-primary hover:text-text-inverse hover:border-primary transition-all duration-300"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-text mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-primary text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Neighborhoods */}
          <div>
            <h3 className="font-heading font-semibold text-text mb-4">Neighborhoods</h3>
            <ul className="space-y-3">
              {neighborhoodLinks.map((name) => (
                <li key={name}>
                  <Link
                    href="/properties"
                    className="text-text-secondary hover:text-primary text-sm transition-colors duration-200"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-text mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
                <span className="text-text-secondary text-sm">
                  Plot 23, Luthuli Avenue, Bugolobi, Kampala, Uganda
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <a href="tel:+256740585696" className="text-text-secondary hover:text-primary text-sm transition-colors">
                  +256 740 585 696
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:kampalaelitestays@gmail.com" className="text-text-secondary hover:text-primary text-sm transition-colors">
                  kampalaelitestays@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">
            &copy; {new Date().getFullYear()} Kampala Elite Stays. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
