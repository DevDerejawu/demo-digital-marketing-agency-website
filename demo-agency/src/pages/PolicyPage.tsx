import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppContext } from "../contexts/AppContext";
import { policySection } from "../contents/siteContents";
import { getLocalizedText } from "../lib/locale";
import { PortableText } from "@portabletext/react";
import type { PolicyCard } from "../types/documents/policySection";
import { Seo } from "../shared/Seo";
import { SimpleNavbar } from "../layout/SimpleNavbar"; 
import { SimpleFooter } from "../layout/SimpleFooter";
import { mainSlug } from "../lib/mainSlug";

// Portable Text components for styling
const portableTextComponents = {
  block: {
    h3: ({ children }: any) => (
      <h3 className="text-2xl font-bold mt-8 mb-4">{children}</h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="text-xl font-semibold mt-6 mb-3">{children}</h4>
    ),
    normal: ({ children }: any) => (
      <p className="text-base leading-relaxed mb-4">{children}</p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-primary pl-4 italic my-4 text-muted-foreground">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc pl-6 mb-4 space-y-1">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal pl-6 mb-4 space-y-1">{children}</ol>
    ),
  },
  marks: {
    strong: ({ children }: any) => (
      <strong className="font-semibold">{children}</strong>
    ),
    em: ({ children }: any) => <em className="italic">{children}</em>,
    link: ({ value, children }: any) => (
      <a
        href={value.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        {children}
      </a>
    ),
  },
};


export function PolicyPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { language } = useAppContext();
  const section = policySection();

  const handleBack = () => {
    // If the user has history in our app, go back. Otherwise, send to home.
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };
  if (!section || !section.cards) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Policy not found</h1>
        <button
          onClick={() => navigate("/")}
          className="text-primary hover:underline mt-4"
        >
          ← Back to home
        </button>
      </div>
    );
  }

  // Find the policy by slug
  const policy = section.cards.find((p: PolicyCard) => p.slug.current === slug);
  if (!policy) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Policy not found</h1>
        <button
          onClick={handleBack}
          className="text-primary hover:underline mt-4"
        >
          ← Back to policies
        </button>
      </div>
    );
  }

  const title = getLocalizedText(policy.title, language);
  const bodyBlocks =
    language === "am" && policy.body.am ? policy.body.am : policy.body.en;

  const formattedDate = policy.effectiveDate
    ? new Date(policy.effectiveDate).toLocaleDateString(
        language === "am" ? "am-ET" : "en-US",
        {
          year: "numeric",
          month: "long",
          day: "numeric",
        },
      )
    : undefined;

    const subBaseUrl = mainSlug(section, 'policy');
  let fullUrl =
    `${import.meta.env.VITE_SITE_URL ?? window.location.origin}${subBaseUrl}/${policy.slug.current}`;
  const descriptionText =
    policy.body?.en?.[0]?.children?.[0]?.text?.slice(0, 160) || "";

  const policySeo = {
    metaTitle: policy.title,
    metaDescription: {
      en: descriptionText,
    },
  };

  return (
    <>
      <Seo seo={policySeo} url={fullUrl} ogType="article" />
      <SimpleNavbar />
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="container mx-auto px-4 py-8 md:py-12 max-w-3xl"
      >
        {/* Back button */}
        <button
          onClick={handleBack}
          className="text-primary hover:underline mb-6 inline-flex items-center gap-2"
        >
          ← {language === "am" ? "ተመለስ" : "Back"}
        </button>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1>

        {/* Effective Date */}
        {formattedDate && (
          <p className="text-sm text-muted-foreground mb-6 pb-6 border-b">
            {language === "am" ? "ውጤታማ ቀን" : "Effective"}: {formattedDate}
          </p>
        )}

        {/* Body */}
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <PortableText
            value={bodyBlocks}
            components={portableTextComponents}
          />
        </div>
      </motion.article>
      <SimpleFooter />
    </>
  );
}
