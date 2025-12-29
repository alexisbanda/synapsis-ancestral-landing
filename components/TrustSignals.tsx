import React from 'react';
import { Shield, Heart, Lock, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

const signals = [
  {
    icon: Shield,
    title: 'Seguridad',
    description: 'Entorno físico y emocionalmente seguro.',
    delay: 0
  },
  {
    icon: Heart,
    title: 'Respeto',
    description: 'Por la medicina y las tradiciones ancestrales.',
    delay: 0.1
  },
  {
    icon: Lock,
    title: 'Confidencialidad',
    description: 'Tu proceso es sagrado, privado y protegido.',
    delay: 0.2
  },
  {
    icon: Scale,
    title: 'Ética',
    description: 'Cumplimiento estricto de legislación local aplicable.',
    delay: 0.3
  }
];

export const TrustSignals: React.FC = () => {
  return (
    <section id="compromiso" className="py-24 relative bg-midnight-950/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-gold-200 mb-4">Nuestro Compromiso</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-600 to-transparent mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {signals.map((signal, index) => (
            <motion.div
              key={signal.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: signal.delay }}
              className="bg-gradient-to-br from-white/5 to-white/[0.02] p-8 rounded-xl border border-white/5 hover:border-gold-500/30 transition-colors group text-center"
            >
              <div className="w-16 h-16 bg-jungle-900 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/40">
                <signal.icon className="w-8 h-8 text-gold-400" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl text-slate-200 mb-3">{signal.title}</h3>
              <p className="text-slate-400 font-light text-sm leading-relaxed">
                {signal.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};