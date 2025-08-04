
import React, { useState, useEffect, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Toaster } from '@/components/ui/toaster';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/contexts/ThemeProvider';
import '@/i18n';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import Home from '@/pages/Home';
import Blog from '@/pages/Blog';
import BlogPost from '@/pages/BlogPost';
import ServiceDetail from '@/pages/ServiceDetail';
import IntegrationServiceDetail from '@/pages/IntegrationServiceDetail';
import Reviews from '@/pages/Reviews';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const [isContactFormOpen, setContactFormOpen] = useState(false);
  const handleOpenContactForm = () => setContactFormOpen(true);
  
  return (
    <Suspense fallback="Loading...">
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <Router>
          <ScrollToTop />
          <Helmet>
            <title>Netcom Activ SRL - Instalații Electrice și Integrare Sisteme | Suceava</title>
            <meta name="description" content="Netcom Activ SRL - Companie românească specializată în instalații electrice și integrare sisteme din Suceava. Consultanță, implementare și suport operațional pentru soluții tehnice complete." />
          </Helmet>

          <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            <Header handleContactClick={handleOpenContactForm} />
            <main className="overflow-x-hidden">
              <Routes>
                <Route path="/" element={<Home handleContactClick={handleOpenContactForm} />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:postId" element={<BlogPost />} />
                <Route path="/servicii/:serviceId" element={<ServiceDetail />} />
                <Route path="/integrare/:integrationId" element={<IntegrationServiceDetail />} />
                <Route path="/recenzii" element={<Reviews />} />
              </Routes>
            </main>
            <Footer />
            <Toaster />
            <ContactForm open={isContactFormOpen} onOpenChange={setContactFormOpen} />
          </div>
        </Router>
      </ThemeProvider>
    </Suspense>
  );
}

export default App;
