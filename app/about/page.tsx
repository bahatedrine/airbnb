import type { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'About Us — Kampala Elite Stays',
  description: 'Learn about Kampala Elite Stays — premium short-term rental platform redefining hospitality in Kampala, Uganda.',
};

export default function AboutPage() {
  return <AboutPageClient />;
}
