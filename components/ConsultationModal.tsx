import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, Mail } from 'lucide-react';
import { HealthAssessmentForm } from './HealthAssessmentForm';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-midnight-900 border border-gold-500/30 w-full max-w-2xl p-6 md:p-8 rounded-2xl shadow-2xl z-10 max-h-[90vh] overflow-y-auto custom-scrollbar"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors z-20"
            >
              <X size={24} />
            </button>

            <div className="mb-6 text-center">
                <h2 className="font-serif text-2xl text-gold-400 mb-1">Pre-Evaluación</h2>
                <p className="text-slate-400 text-sm">
                Completa este formulario para analizar tu perfil antes de la consulta.
                </p>
            </div>

            <HealthAssessmentForm />
            
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col items-center gap-2">
                <p className="text-xs text-slate-600">¿Tienes dudas urgentes?</p>
                <div className="flex gap-4">
                    <a href="https://wa.me/593996397537" target="_blank" rel="noreferrer" className="text-xs text-gold-600 hover:text-gold-400 flex items-center gap-1"><Phone size={12}/> Soporte 1</a>
                    <a href="mailto:synapsisancestral@gmail.com" className="text-xs text-slate-500 hover:text-slate-300 flex items-center gap-1"><Mail size={12}/> Email</a>
                </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};