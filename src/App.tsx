import { Routes, Route, useLocation } from 'react-router-dom';
import { Homepage } from './pages/HomePage'; 
import { PageRenderer } from './pages/SubpageRenderer'; 
import { siteContent } from './contents/siteContents';
import { getLinkMetadata } from './utils/linkResolver';
import { SimpleNavbar } from './components/SimpleNavbar';
import { SimpleFooter } from './components/SimpleFooter';
import { BlogPostPage } from './pages/BlogPostPage';
import { PolicyPage } from './pages/PolicyPage';
import { NotFoundPage } from './pages/NotFound';
import { useEffect } from 'react';
import { sendPageView } from './lib/analytics';

function AppRoutes() {
  const location = useLocation();
useEffect(() => {
  console.log('APP MOUNTED');
}, []);
  // Track page views on route change
  useEffect(() => {
    sendPageView(location.pathname + location.hash);
  }, [location]);
  const content = siteContent();
  const { hero, siteSettings, formDestination, ...rest } = content;
  const {blogSection, policySection}= content

  const subpageSections = Object.values(rest).filter((section) => {
    const link = getLinkMetadata(section);
    return link && !link.isAnchor;
  });


  const blogLinkMetadata = getLinkMetadata(blogSection);
  const policyLinkMetadata = getLinkMetadata(policySection)

  return (
    <Routes>
      {/* Homepage - Full Layout */}
      <Route path="/" element={<Homepage />} />
      <Route path={`${blogLinkMetadata?.href? blogLinkMetadata.href: '/blog' }/:slug`} element={<BlogPostPage/>}/>
      <Route path={`${policyLinkMetadata?.href? policyLinkMetadata.href: '/policies'}/:slug`} element={<PolicyPage/>}/>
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
  );
}

export default function App() {
  return <AppRoutes />
}