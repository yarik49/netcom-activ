
import React from 'react';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import About from '@/components/About';
import Contact from '@/components/Contact';
import CtaNewsletter from '@/components/CtaNewsletter';

function Home({ handleContactClick }) {
  return (
    <>
      <Hero handleContactClick={handleContactClick} />
      <div className="section-bg"><Stats /></div>
      <Services />
      <div className="section-bg"><About /></div>
      <CtaNewsletter />
      <div className="section-bg"><Contact /></div>
    </>
  );
}

export default Home;
