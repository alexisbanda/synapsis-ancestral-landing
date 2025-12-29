import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "¿Es necesario tener experiencia previa con plantas maestras?",
    answer: "No es necesario. Nuestro enfoque es inclusivo y guiado paso a paso. La consulta inicial nos permite evaluar tu sensibilidad y recomendarte la medicina y dosis adecuada para tu nivel de experiencia, asegurando una introducción suave y respetuosa."
  },
  {
    question: "¿Cómo garantizan la seguridad durante las ceremonias?",
    answer: "La seguridad es nuestro pilar fundamental. Trabajamos con protocolos estrictos de exclusión médica, acompañamiento constante (sitter) durante la experiencia y un entorno contenido. Nunca estarás solo durante tu proceso; estamos capacitados para sostener espacios de alta intensidad emocional."
  },
  {
    question: "¿Qué debo hacer para prepararme antes de una sesión?",
    answer: "La preparación es clave. Recomendamos una dieta ligera al menos 3 días antes: libre de carnes rojas, alcohol, picantes, lácteos y alimentos ultraprocesados. También sugerimos abstinencia sexual y de consumo de noticias violentas para preparar tu campo energético y mental."
  },
  {
    question: "¿Por qué es obligatoria la consulta inicial gratuita?",
    answer: "Para nosotros, la ética es primero. Necesitamos conocer tu historial médico, estado emocional actual y medicación vigente para asegurar que no existan contraindicaciones farmacológicas o psicológicas. Es un filtro de seguridad indispensable para tu bienestar."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-midnight-900 relative">
      {/* Background subtleties */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-jungle-800/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-4"
          >
            <Sparkles className="text-gold-400 w-8 h-8 opacity-70" />
          </motion.div>
          <h2 className="font-serif text-3xl md:text-4xl text-slate-100 mb-4">
            Preguntas <span className="text-gold-400">Frecuentes</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Resolvemos tus dudas para que inicies tu camino con confianza y claridad.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-white/5 rounded-lg overflow-hidden bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-serif text-lg font-medium transition-colors ${openIndex === index ? 'text-gold-300' : 'text-slate-200'}`}>
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-gold-500" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};