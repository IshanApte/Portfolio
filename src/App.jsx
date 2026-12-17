import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

import { About, Contact, Experience, Feedbacks, Hero, Navbar, Works, CursorFilter, AnimatedSection} from "./components";
import Footer from "./components/Footer";

// Route-level and below-the-fold code splitting: none of these are needed
// for the initial home page paint, so keep them out of the main bundle.
const BlogLayout = lazy(() => import("./components/BlogLayout"));
const BlogPost = lazy(() => import("./components/BlogPost"));
const PrivacyPolicy = lazy(() => import("./components/legal/PrivacyPolicy"));
const FloatingChatbot = lazy(() => import("./components/FloatingChatbot"));

const App = () => {
  useEffect(() => {
    // Start at the top, or at the section a link like /#projects points to
    window.history.scrollRestoration = 'manual';
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Also handle any route changes
    const handleRouteChange = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    
    return () => {
      // Cleanup if needed
    };
  }, []);

  return (
    <BrowserRouter>
      <Analytics />
      {/* <CursorFilter /> */}
      <Routes>
        <Route path="/" element={
          <div className='relative z-0 animated-gradient-background'>
            <div id="top">
              <Navbar />
              <Hero />
            </div>
            
            {/* About Section - Gray background */}
            {/* <AnimatedSection isGray={true} delay={0.1}>
              <About />
            </AnimatedSection> */}
            
            {/* Projects: animates its own cards in, so it skips the AnimatedSection fade */}
            <section id="projects" className="relative z-0">
              <Works />
            </section>

            <AnimatedSection id="experience">
              <Experience />
            </AnimatedSection>
              
            <AnimatedSection id="contact">
              <Contact />
            </AnimatedSection>
            
            <Footer />

            {/* Add the floating chatbot */}
            <Suspense fallback={null}>
              <FloatingChatbot />
            </Suspense>
          </div>
        } />
        <Route path="/blog" element={
          <div className="bg-background">
            <Navbar />
            <Suspense fallback={null}>
              <BlogLayout />
            </Suspense>
            <Footer />
          </div>
        } />
        <Route path="/blog/:id" element={
          <div className="bg-background">
            <Navbar />
            <Suspense fallback={null}>
              <BlogPost />
            </Suspense>
            <Footer />
          </div>
        } />
        <Route path="/privacy-policy" element={
          <Suspense fallback={null}>
            <PrivacyPolicy />
          </Suspense>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
