import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Seo } from '../components/common/Seo';
import { getLinkMetadata } from '../utils/linkResolver';
import { ServicesSection } from '../components/sections/Services';
import { FeaturesSection } from '../components/sections/Features';
import { PricingSection } from '../components/sections/Pricing';
import { PortfolioSection } from '../components/sections/Portfolio';
import { TestimonialsSection } from '../components/sections/Testimonials';
import { TeamSection } from '../components/sections/Team';
import { FaqSection } from '../components/sections/Faq';
import { BlogSection } from '../components/sections/Blog';
import { PolicySection } from '../components/sections/Policy';
import { LeadForm } from '../components/sections/LeadForm';
import { AboutSection } from '../components/sections/About';
import { ContactSection } from '../components/sections/Contact';

interface PageRendererProps {
  section: any;
}

export function PageRenderer({ section }: PageRendererProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [section]);

  if (!section || section.enabled === false) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Section not found</h1>
      </div>
    );
  }

  // Get link metadata for URL
  const link = getLinkMetadata(section);
  const fullUrl = link?.href ? `${import.meta.env.VITE_SITE_URL}${link.href}` : undefined;

  // Determine which section to render
  const renderSection = () => {
    switch (section._type) {
      case 'servicesSection':
        return <ServicesSection variant="subpage" />;
      case 'featuresSection':
        return <FeaturesSection variant="subpage" />;
      case 'pricingSection':
        return <PricingSection variant="subpage" />;
      case 'portfolioSection':
        return <PortfolioSection variant="subpage" />;
      case 'testimonialsSection':
        return <TestimonialsSection variant="subpage" />;
      case 'teamSection':
        return <TeamSection variant="subpage" />;
      case 'faqSection':
        return <FaqSection variant="subpage" />;
      case 'blogSection':
        return <BlogSection variant="subpage" />;
      case 'policySection':
        return <PolicySection variant="subpage" />;
      case 'leadForm':
        return <LeadForm variant="subpage" />;
      case 'about':
        return <AboutSection variant="subpage" />;
      case 'contact':
        return <ContactSection variant="subpage" />;
      default:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="container mx-auto px-4 py-12"
          >
            <h1 className="text-4xl font-bold mb-4">
              {section.sectionTitle?.en || 'Section'}
            </h1>
            {section.sectionSubtitle?.en && (
              <p className="text-xl text-muted-foreground mb-8">
                {section.sectionSubtitle.en}
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {section.cards?.map((card: any) => (
                <div key={card._key} className="p-4 border rounded-lg">
                  {card.title?.en || 'Untitled'}
                </div>
              ))}
            </div>
          </motion.div>
        );
    }
  };

  return (
    <>
      {/* SEO */}
      <Seo seo={section.seo} url={fullUrl} />

      {/* Section Content */}
      {renderSection()}
    </>
  );
}