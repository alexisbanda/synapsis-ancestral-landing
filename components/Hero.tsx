import React from 'react';
import { motion } from 'framer-motion';
import logo from '../src/assets/logo.png';

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden">
      {/* Background Gradient Spotlights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-jungle-700/20 rounded-full blur-[120px] mix-blend-screen animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gold-600/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 pointer-events-none z-10"
      >
        {/* Mouse Shape */}
        <div className="w-[30px] h-[50px] border-2 border-gold-500/30 rounded-full flex justify-center pt-2 backdrop-blur-sm bg-midnight-900/20">
          <motion.div 
            animate={{ y: [0, 12, 0], opacity: [1, 0, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-1.5 bg-gold-400 rounded-full"
          />
        </div>
      </motion.div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="mb-8 flex justify-center relative"
        >
           {/* Logo Container */}
           <div className="relative w-48 h-48 md:w-80 md:h-80 flex items-center justify-center">
               {/* Glow effect behind logo */}
               <div className="absolute inset-0 bg-gold-500/20 blur-[60px] rounded-full pointer-events-none mix-blend-screen"></div>
               
               {/* Custom Logo Image */}
               <img 
                 src={logo} 
                 alt="Synapsis Ancestral Logo" 
                 className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_25px_rgba(0,0,0,0.5)]"
               />
           </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-100 via-gold-300 to-gold-100 mb-6 drop-shadow-sm leading-tight"
        >
          Honrando la <br/> Sabiduría Ancestral
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-serif text-xl md:text-3xl text-slate-300 mb-8 italic font-light"
        >
          Cuidando el Viaje Moderno
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="font-sans text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Un espacio sagrado de transformación y autoconocimiento en Ecuador.
          Donde la ciencia se encuentra con el espíritu.
        </motion.p>

        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          whileHover="hover"
          whileTap="tap"
          variants={{
            hover: { scale: 1.05 },
            tap: { scale: 0.95 }
          }}
          onClick={onCtaClick}
          className="group relative z-30 px-10 py-5 bg-midnight-900/60 backdrop-blur-md border border-gold-500/50 text-gold-100 font-serif font-bold tracking-[0.2em] uppercase overflow-hidden rounded-sm cursor-pointer hover:border-gold-400 transition-colors shadow-[0_0_20px_rgba(217,119,6,0.15)]"
        >
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-gold-600/20 to-gold-500/20"
            initial={{ x: "-100%" }}
            variants={{
              hover: { x: "0%" },
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          <motion.div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 duration-500 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-400/10 via-transparent to-transparent"
          />
          <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">Agendar Consulta Gratuita</span>
        </motion.button>
      </div>
    </section>
  );
};