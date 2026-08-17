import { Hero } from '../components/sections/Hero';
import { ServicesSection } from '../components/sections/Services';
import { FeaturesSection } from '../components/sections/Features';
import { PricingSection } from '../components/sections/Pricing';
import { PortfolioSection } from '../components/sections/Portfolio';
import { getLinkMetadata } from '../utils/linkResolver';
import { siteContent } from '../contents/siteContents';
import { TestimonialsSection } from '../components/sections/Testimonials';
import { TeamSection } from '../components/sections/Team';
import { FaqSection } from '../components/sections/Faq';
import { BlogSection } from '../components/sections/Blog';
import { PolicySection } from '../components/sections/Policy';
import { LeadForm } from '../components/sections/LeadForm';
import { Footer } from '../components/Footer/Footer';
import { AboutSection } from '../components/sections/About';
import { ContactSection } from '../components/sections/Contact';
import { Header } from '../components/Header';
import { Seo } from '../components/common/Seo';

export function Homepage() {
  const content = siteContent();

  const sections = [
    { key: 'servicesSection', component: ServicesSection },
    { key: 'featuresSection', component: FeaturesSection },
    { key: 'pricingSection', component: PricingSection },
    { key: 'portfolioSection', component: PortfolioSection },
    { key: 'testimonialsSection', component: TestimonialsSection },
    { key: 'teamSection', component: TeamSection },
    { key: 'faqSection', component: FaqSection },
    { key: 'blogSection', component: BlogSection },
    { key: 'policySection', component: PolicySection },
    { key: 'leadForm', component: LeadForm },
    {key:'about', component: AboutSection},
    {key:'contact', component:ContactSection},
  ];

  return (
    <>
      <Seo url={import.meta.env.VITE_SITE_URL}/>
      <Header/>
      <Hero />
      {sections.map(({ key, component: Component }) => {
        const { formDestination, hero, siteSettings, ...rest } = content;
        const section = content[key as keyof typeof rest];
        const link = getLinkMetadata(section);
        
        if (!link?.isAnchor) return null;
        return (
          <section key={key} id={link.href.replace('/#', '')}>
            <Component variant="homepage" />
          </section>
        );
      })}
      <Footer/>
    </>
  );
}