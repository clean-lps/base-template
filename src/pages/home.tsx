import { Layout } from '@/components/layout';
import { HeroSection } from '@/components/sections';
import { ServicesSection } from '@/components/sections';
import { PhotoCarouselSection } from '@/components/sections';
import { FAQSection } from '@/components/sections';
import { ContactSection } from '@/components/sections';
import { SEOHead } from '@/components/common';

export default function HomePage() {
  return (
    <Layout>
      <SEOHead title="Placeholder Business - Home" description="Placeholder description for the business." pathname="/" />
      <HeroSection />
      <ServicesSection />
      <PhotoCarouselSection />
      <FAQSection />
      <ContactSection isHomePage={true} />
    </Layout>
  );
};