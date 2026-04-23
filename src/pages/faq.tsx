import { Layout } from '@/components/layout';
import { FAQSection } from '@/components/sections';
import { SEOHead } from '@/components/common';

export default function FAQPage() {
  return (
    <Layout>
      <SEOHead title="Placeholder Business - FAQ" description="Placeholder description for FAQ." pathname="/faq" />
      <FAQSection />
    </Layout>
  );
};