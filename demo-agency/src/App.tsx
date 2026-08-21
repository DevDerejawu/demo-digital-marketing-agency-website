import { Routes, Route, useLocation } from "react-router-dom";
import { Homepage } from "./pages/HomePage";
import { PageRenderer } from "./pages/SubpageRenderer";
import { siteContent } from "./contents/siteContents";
import { getLinkMetadata } from "./lib/linkResolver";
import { SimpleNavbar } from "./layout/SimpleNavbar"; 
import { SimpleFooter } from "./layout/SimpleFooter";
import { BlogPostPage } from "./pages/BlogPostPage";
import { PolicyPage } from "./pages/PolicyPage";
import { NotFoundPage } from "./pages/NotFound";
import { FloatingTelegram } from "./chat/FloatingTelegram";
import { useEffect } from "react";
import { sendPageView } from "./lib/analytics";
import { ChatWidget } from "./chat/ChatWidget";
import { PricingDetailPage } from "./pages/PricingDetailPage";
import { mainSlug } from "./lib/mainSlug";

function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    console.log("APP MOUNTED");
  }, []);

  // Track page views on route change
  useEffect(() => {
    sendPageView(location.pathname + location.hash);
  }, [location]);

  const content = siteContent();
  const { hero, siteSettings, formDestination, ...rest } = content;
  const { blogSection, policySection, pricingSection } = content;

  const subpageSections = Object.values(rest).filter((section) => {
    const link = getLinkMetadata(section);
    return link && !link.isAnchor;
  });

  

  return (
    <>
      <Routes>
        {/* Homepage - Full Layout */}
        <Route path="/" element={<Homepage />} />
        <Route
          path={`${mainSlug(blogSection, 'blog')}/:slug`}
          element={<BlogPostPage />}
        />
        <Route
          path={`${mainSlug(policySection, 'policy')}/:slug`}
          element={<PolicyPage />}
        />
        <Route
          path={`${mainSlug(pricingSection, 'pricing')}/:slug`}
          element={<PricingDetailPage />}
        />
        {/* Dynamic Subpages - Simple Layout */}
        {subpageSections.map((section) => {
          const link = getLinkMetadata(section);
          if (!link) return null;
          return (
            <Route
              key={section._id}
              path={link.href}
              element={
                <div className="min-h-screen flex flex-col">
                  <SimpleNavbar />
                  <PageRenderer section={section} />
                  <SimpleFooter />
                </div>
              }
            />
          );
        })}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {/* ✅ Floating Telegram - shows on ALL pages */}
      <FloatingTelegram />
      <ChatWidget />
    </>
  );
}

export default function App() {
  return <AppRoutes />;
}
