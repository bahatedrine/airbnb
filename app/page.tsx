import Hero from '@/components/home/Hero';
import StatsBar from '@/components/home/StatsBar';
import FeaturedProperties from '@/components/home/FeaturedProperties';
import NeighborhoodGrid from '@/components/home/NeighborhoodGrid';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <FeaturedProperties />
      <NeighborhoodGrid />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  );
}
