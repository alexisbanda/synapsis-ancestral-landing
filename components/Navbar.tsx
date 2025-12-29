import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../src/assets/logo.png';

export const Navbar: React.FC<NavbarProps> = ({ onCtaClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-midnight-900/90 backdrop-blur-md border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src={logo} alt="Synapsis Ancestral" className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(217,119,6,0.5)]" />
          <span className="font-serif text-xl md:text-2xl font-bold text-slate-100 tracking-wider">
            Synapsis <span className="text-gold-400">Ancestral</span>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('compromiso')} className="text-sm font-medium hover:text-gold-300 transition-colors uppercase tracking-widest">Compromiso</button>
          <button onClick={() => scrollToSection('medicinas')} className="text-sm font-medium hover:text-gold-300 transition-colors uppercase tracking-widest">Medicinas</button>
          <button onClick={() => scrollToSection('metodo')} className="text-sm font-medium hover:text-gold-300 transition-colors uppercase tracking-widest">Proceso</button>
          
          <motion.button
            type="button"
            onClick={onCtaClick}
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(217,119,6,0.6)" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gradient-to-r from-gold-600 to-gold-400 text-midnight-900 font-bold rounded-full shadow-[0_0_15px_rgba(217,119,6,0.3)] transition-colors"
          >
            Agendar Consulta
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gold-200 p-2">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-midnight-900 border-b border-white/10 overflow-hidden absolute w-full top-full left-0 shadow-2xl"
          >
            <div className="flex flex-col items-center py-8 gap-6">
              <button onClick={() => scrollToSection('compromiso')} className="text-lg hover:text-gold-300">Compromiso</button>
              <button onClick={() => scrollToSection('medicinas')} className="text-lg hover:text-gold-300">Medicinas</button>
              <button onClick={() => scrollToSection('metodo')} className="text-lg hover:text-gold-300">Proceso</button>
              
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  // Small delay to ensure menu closes smoothly before modal opens
                  setTimeout(onCtaClick, 300); 
                }}
                className="px-8 py-3 bg-gold-500 text-midnight-900 font-bold rounded-full shadow-lg"
              >
                Agendar Consulta
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};