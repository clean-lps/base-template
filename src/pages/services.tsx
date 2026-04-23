import { Layout } from '@/components/layout';
import { ServicesSection } from '@/components/sections';
import { SEOHead } from '@/components/common';

export default function ServicesPage() {
  return (
    <Layout>
      <SEOHead title="Placeholder Business - Services" description="Placeholder description for services." pathname="/services" />
      <ServicesSection />
    </Layout>
  );
};