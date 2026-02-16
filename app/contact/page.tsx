import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact Us — Kampala Elite Stays',
  description: 'Get in touch with Kampala Elite Stays. We are here to help with your booking inquiries and support needs.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}
