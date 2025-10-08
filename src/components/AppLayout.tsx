import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import Navigation from './Navigation';
import Hero from './Hero';
import Features from './Features';
import VerificationDemo from './VerificationDemo';
import Education from './Education';
import TrustNetwork from './TrustNetwork';
import Pricing from './Pricing';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Features />
      <VerificationDemo />
      <Education />
      <TrustNetwork />
      <Pricing />
      <Footer />
    </div>
  );
};

export default AppLayout;
