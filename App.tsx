import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { TrustSignals } from './components/TrustSignals';
import { MedicineCatalog } from './components/MedicineCatalog';
import { AboutFacilitator } from './components/AboutFacilitator';
import { CeremonyFormats } from './components/CeremonyFormats';
import { Methodology } from './components/Methodology';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ConsultationModal } from './components/ConsultationModal';
import { SynapticBackground } from './components/SynapticBackground';
import { Testimonials } from './components/Testimonials';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-midnight-900 via-jungle-900 to-midnight-900 overflow-hidden relative">
      {/* Replaced static background with Interactive Canvas */}
      <SynapticBackground />
      
      <Navbar onCtaClick={openModal} />
      
      <main className="relative z-10">
        <Hero onCtaClick={openModal} />
        <TrustSignals />
        <AboutFacilitator />
        <MedicineCatalog />
        <CeremonyFormats />
        <Methodology />
        <Testimonials /> 
        <FAQ />
      </main>

      <Footer />
      <FloatingWhatsApp />
      
      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;