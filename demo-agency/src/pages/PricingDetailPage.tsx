import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppContext } from '../contexts/AppContext'; 
import { pricingSection } from '../contents/siteContents';
import { Seo } from '../shared/Seo'; 
import { PricingDetailHeader } from '../sections/Pricing/detail/PricingDetailHeader';
import { PricingDetailFeatures } from '../sections/Pricing/detail/PricingDetailFeatures'; 
import { PricingDetailFaqs } from '../sections/Pricing/detail/PricingDetailFaqs'; 
import { PricingDetailCta } from '../sections/Pricing/detail/PricingDetailCta'; 
import { getPricingDetail } from '../chat/getPricingDetail'; 
import { SimpleFooter } from '../layout/SimpleFooter';
import { SimpleNavbar } from '../layout/SimpleNavbar'; 

export function PricingDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { language } = useAppContext();
  const section = pricingSection();

  const pkg = section?.cards?.find(
    (p) => p.detailPage?.slug?.current === slug
  );


  const handleBack = () => {
    // If the user has history in our app, go back. Otherwise, send to home.
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  if (!section || !pkg || !pkg.detailPage) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Package not found</h1>
        <button
          onClick={handleBack}
          className="text-primary hover:underline mt-4"
        >
          ← Back to pricing
        </button>
      </div>
    );
  }

  const {
    seo,
    fullUrl,
    name,
    description,
    detailedDescription,
    formattedPrice,
    billingLabel,
    isRecommended,
    ctaLink,
  } = getPricingDetail(pkg, section, language);

  return (
    <>
      <Seo seo={seo} url={fullUrl} ogType="article" />
       <SimpleNavbar />

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="container mx-auto px-4 py-8 md:py-12 max-w-4xl"
      >
        <PricingDetailHeader
          name={name}
          description={description}
          formattedPrice={formattedPrice}
          billingLabel={billingLabel}
          isRecommended={isRecommended}
        />

        {detailedDescription && (
          <div className="prose prose-lg max-w-none dark:prose-invert mb-10">
            <p>{detailedDescription}</p>
          </div>
        )}

        <PricingDetailFeatures features={pkg.detailPage.features || []} />

        <PricingDetailFaqs faqs={pkg.detailPage.faqs || []} />

        <PricingDetailCta
          card={pkg}
          resolvedCtaMode={pkg.ctaMode || section.defaultCtaMode}
          resolvedCtaLink={ctaLink}

        />
      </motion.article>
       <SimpleFooter />
    </>
  );
}