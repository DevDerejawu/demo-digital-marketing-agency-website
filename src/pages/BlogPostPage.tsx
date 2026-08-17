import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";
import { blogSection } from "../contents/siteContents";
import { getLocalizedText } from "../lib/locale";
import { getImageUrl } from "../lib/image";
import { PortableText } from "@portabletext/react";
import type { BlogPostCard } from "../types/documents/blogSection";
import { getLinkMetadata } from "../utils/linkResolver";
import { Seo } from "../components/common/Seo";
import { SimpleNavbar } from "../components/SimpleNavbar";
import { SimpleFooter } from "../components/SimpleFooter";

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

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { language } = useAppContext();
  const section = blogSection();

  if (!section || !section.cards) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Blog not found</h1>
        <button
          onClick={() => navigate("/")}
          className="text-primary hover:underline mt-4"
        >
          ← Back to home
        </button>
      </div>
    );
  }

  const blogLink = getLinkMetadata(section);
  // Find the post by slug
  const post = section.cards.find((p: BlogPostCard) => p.slug.current === slug);

  if (!post || !blogLink) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <button
          onClick={() => navigate(-1)}
          className="text-primary hover:underline mt-4"
        >
          ← Back to blog
        </button>
      </div>
    );
  }

  const title = getLocalizedText(post.title, language);
  const excerpt = getLocalizedText(post.excerpt, language);
  const coverImage = post.coverImage
    ? getImageUrl(post.coverImage, { width: 1200, quality: 85 })
    : null;
  const bodyBlocks =
    language === "am" && post.body.am ? post.body.am : post.body.en;
  const authorName = post.author?.name;
  const authorPhoto = post.author?.photo
    ? getImageUrl(post.author.photo, { width: 100, quality: 90 })
    : null;

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(
        language === "am" ? "am-ET" : "en-US",
        {
          year: "numeric",
          month: "long",
          day: "numeric",
        },
      )
    : undefined;

  let fullUrl =
    import.meta.env.VITE_SITE_URL + (blogLink.isAnchor
      ? blogLink.href
        ? blogLink.href
        : "/#blog"
      : blogLink.href
        ? blogLink.href
        : "/blog") + "/" + post.slug.current;

  const postSeo = {
    metaTitle: post.title,
    metaDescription: post.excerpt,
    ogImage: post.coverImage,
    keywords: post.categories || [],
  };

  return (
    <>
    <Seo seo={postSeo} url={fullUrl} ogType="article" />
      <SimpleNavbar/>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="container mx-auto px-4 py-8 md:py-12 max-w-3xl"
      >
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="text-primary hover:underline mb-6 inline-flex items-center gap-2"
        >
          ← {language === "am" ? "ተመለስ" : "Back"}
        </button>

        {/* Cover Image */}
        {coverImage && (
          <img
            src={coverImage}
            alt={title}
            className="w-full rounded-xl mb-6"
            loading="lazy"
          />
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1>

        {/* Excerpt */}
        <p className="text-lg text-muted-foreground mb-4">{excerpt}</p>

        {/* Author & Date */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground mb-6 pb-6 border-b">
          {authorPhoto && (
            <img
              src={authorPhoto}
              alt={authorName}
              className="w-10 h-10 rounded-full object-cover"
            />
          )}
          <div>
            {authorName && (
              <div className="font-medium text-foreground">{authorName}</div>
            )}
            {formattedDate && <div>{formattedDate}</div>}
          </div>
        </div>

        {/* Body */}
        <div className="prose prose-lg max-w-none dark:prose-invert">
          <PortableText
            value={bodyBlocks}
            components={portableTextComponents}
          />
        </div>
      </motion.article>
      <SimpleFooter/>
    </>
  );
}
