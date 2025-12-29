import React from 'react';
import { motion } from 'framer-motion';
import { Users, User, Tent } from 'lucide-react';

const formats = [
  {
    icon: User,
    title: 'Sesión Individual',
    subtitle: 'Atención Focalizada',
    description: 'Un espacio íntimo diseñado exclusivamente para tu proceso personal. Ideal para trabajar traumas específicos o para quienes buscan privacidad absoluta.',
    features: ['Atención 1 a 1', 'Fecha Flexible', 'Integración Personalizada']
  },
  {
    icon: Users,
    title: 'Ceremonia Grupal',
    subtitle: 'La Fuerza de la Tribu',
    description: 'La energía colectiva potencia la sanación. Comparte el viaje con un grupo reducido de personas en un ambiente de hermandad y respeto.',
    features: ['Cupos Limitados', 'Energía Colectiva', 'Costos Accesibles']
  },
  {
    icon: Tent,
    title: 'Retiros de Inmersión',
    subtitle: 'Desconexión Total',
    description: 'Experiencias de varios días en la naturaleza para desconectar del mundanal ruido y profundizar verdaderamente en tu ser interior.',
    features: ['Hospedaje Incluido', 'Múltiples Sesiones', 'Naturaleza Pura']
  }
];

export const CeremonyFormats: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-midnight-900 to-jungle-900/40 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-slate-100 mb-4">
            Formatos de <span className="text-gold-400">Ceremonia</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Adaptamos la experiencia a tus necesidades. Ya sea que busques privacidad o comunidad, tenemos un espacio para ti.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {formats.map((format, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-midnight-950/50 border border-white/5 p-8 rounded-2xl hover:border-gold-500/30 transition-all hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 bg-gold-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors">
                <format.icon className="w-7 h-7 text-gold-400" />
              </div>
              
              <h3 className="font-serif text-xl text-white mb-1">{format.title}</h3>
              <span className="text-xs text-gold-600 font-bold uppercase tracking-wider block mb-4">{format.subtitle}</span>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6 border-b border-white/5 pb-6 min-h-[80px]">
                {format.description}
              </p>

              <ul className="space-y-2">
                {format.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-xs text-slate-500">
                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
