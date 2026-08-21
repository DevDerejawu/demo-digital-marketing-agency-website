import { Hero } from '../layout/Hero';
import { ServicesSection } from '../sections/Services';
import { FeaturesSection } from '../sections/Features';
import { PricingSection } from '../sections/Pricing';
import { PortfolioSection } from '../sections/Portfolio';
import { getLinkMetadata } from '../lib/linkResolver';
import { siteContent } from '../contents/siteContents';
import { TestimonialsSection } from '../sections/Testimonials';
import { TeamSection } from '../sections/Team';
import { FaqSection } from '../sections/Faq';
import { BlogSection } from '../sections/Blog';
import { PolicySection } from '../sections/Policy';
import { LeadForm } from '../sections/LeadForm';
import { Footer } from '../layout/Footer/Footer';
import { AboutSection } from '../sections/About';
import { ContactSection } from '../sections/Contact';
import { Header } from '../layout/Header';
import { Seo } from '../shared/Seo';
import { HowItWorksSection } from '../sections/HowItWorks';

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
    { key: 'howItWorksSection', component: HowItWorksSection },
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