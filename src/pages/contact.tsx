import { Layout } from '@/components/layout';
import { ContactSection } from '@/components/sections';
import { SEOHead } from '@/components/common';

export default function ContactPage() {
  return (
    <Layout>
      <SEOHead title="Placeholder Business - Contact" description="Placeholder description for contact page." pathname="/contact" />
      <ContactSection isHomePage={false} />
    </Layout>
  );
};