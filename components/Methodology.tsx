import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, Droplets, Flame, RefreshCw } from 'lucide-react';

const steps = [
  {
    id: 1,
    icon: ClipboardCheck,
    title: 'Consulta Inicial',
    subtitle: 'Gratuita y Obligatoria',
    description: 'Evaluación exhaustiva de salud física y mental para asegurar tu bienestar.'
  },
  {
    id: 2,
    icon: Droplets,
    title: 'Preparación',
    subtitle: 'Cuerpo y Mente',
    description: 'Pautas estrictas de dieta, abstinencia y establecimiento de intención clara.'
  },
  {
    id: 3,
    icon: Flame,
    title: 'Ceremonia',
    subtitle: 'Espacio Sagrado',
    description: 'Un contenedor seguro donde el viaje se desarrolla con respeto y reverencia.'
  },
  {
    id: 4,
    icon: RefreshCw,
    title: 'Integración',
    subtitle: 'El Anclaje',
    description: 'Sesiones de seguimiento para aplicar las enseñanzas en tu vida cotidiana.'
  }
];

export const Methodology: React.FC = () => {
  return (
    <section id="metodo" className="py-24 bg-jungle-900 relative overflow-hidden">
       {/* Decorative Elements */}
       <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"></div>
       
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-serif text-3xl md:text-5xl text-gold-100 mb-6">Nuestra Metodología</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            El verdadero trabajo no es solo tomar una medicina, es el proceso completo de antes, durante y después.
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:flex justify-between items-start relative">
          {/* Connector Line */}
          <div className="absolute top-10 left-0 w-full h-0.5 bg-slate-700/50 -z-10"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="w-1/4 px-4 flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 bg-midnight-900 border-2 border-gold-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(234,179,8,0.2)] z-10">
                <step.icon className="w-8 h-8 text-gold-400" />
              </div>
              <h3 className="font-serif text-xl text-white font-bold mb-1">{step.title}</h3>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-500 mb-3 block">{step.subtitle}</span>
              <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-12 relative pl-8">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-700/50"></div>
          
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[3.25rem] w-12 h-12 bg-midnight-900 border-2 border-gold-500 rounded-full flex items-center justify-center shadow-lg">
                <step.icon className="w-5 h-5 text-gold-400" />
              </div>
              <h3 className="font-serif text-xl text-white font-bold">{step.title}</h3>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-500 mb-2 block">{step.subtitle}</span>
              <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};