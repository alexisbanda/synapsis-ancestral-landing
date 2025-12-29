import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    text: "Llegué buscando respuestas y encontré un hogar dentro de mí. La contención del equipo es impecable; nunca me sentí sola durante el proceso.",
    author: "María Fernanda C.",
    location: "Quito, EC",
    delay: 0
  },
  {
    text: "Escéptico al principio, pero la seriedad científica combinada con el respeto ancestral me dio la confianza que necesitaba. Una experiencia que marca un antes y un después.",
    author: "Dr. Esteban V.",
    location: "Cuenca, EC",
    delay: 0.1
  },
  {
    text: "Synapsis no es solo un lugar, es un puente. La integración posterior a la ceremonia fue clave para entender mis patrones. Eternamente agradecida.",
    author: "Sarah J.",
    location: "California, USA",
    delay: 0.2
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 relative bg-midnight-950/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-slate-100 mb-4">
            Voces del <span className="text-gold-400">Alma</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto italic">
            Historias reales de transformación y renacimiento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: t.delay, duration: 0.6 }}
              className="relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-gold-500/30 transition-all group"
            >
              <Quote className="absolute top-6 left-6 w-8 h-8 text-gold-600/20 group-hover:text-gold-500/40 transition-colors" />
              
              <div className="flex gap-1 mb-4 justify-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-gold-500 fill-gold-500" />
                ))}
              </div>

              <p className="text-slate-300 font-serif leading-relaxed text-center mb-6 relative z-10 italic">
                "{t.text}"
              </p>

              <div className="text-center border-t border-white/5 pt-4">
                <h4 className="text-gold-200 font-bold">{t.author}</h4>
                <span className="text-xs text-slate-500 uppercase tracking-wider">{t.location}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};