import React from 'react';
import { motion } from 'framer-motion';
import facilitatorImage from '../src/assets/facilitator.jpg';

export const AboutFacilitator: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-midnight-950">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
          
          {/* Image Side - Profile Card Design */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-5/12"
          >
            <div className="relative group max-w-sm mx-auto">
              
              {/* Back Glow */}
              <div className="absolute inset-0 bg-gold-500/10 blur-2xl rounded-xl -z-10 group-hover:bg-gold-500/20 transition-all duration-700"></div>
              
              {/* Card Container */}
              <div className="relative bg-midnight-900 border border-gold-500/30 p-4 rounded-xl shadow-2xl">
                 
                 {/* Image Frame */}
                 <div className="aspect-[3/4] overflow-hidden rounded-lg mb-0 relative">
                    <img 
                      src={facilitatorImage} 
                      alt="Facilitador Synapsis Ancestral" 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
                    />
                    {/* Inner Border Overlay */}
                    <div className="absolute inset-0 border border-white/10 rounded-lg pointer-events-none"></div>
                 </div>

                 {/* Nameplate / Caption */}
                 <div className="text-center pt-5 pb-2">
                    <div className="w-12 h-0.5 bg-gold-500 mx-auto mb-3"></div>
                    <p className="text-xs text-gold-400 uppercase tracking-[0.2em] font-bold mb-1">Guía Principal</p>
                    <p className="font-serif text-slate-300 italic text-sm">"Sosteniendo el espacio sagrado"</p>
                 </div>
              </div>

              {/* Decorative Corners */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gold-500/50 rounded-tl-lg"></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gold-500/50 rounded-br-lg"></div>

            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-7/12 text-center md:text-left"
          >
            <h2 className="font-serif text-3xl md:text-5xl text-slate-100 mb-6">
              Experiencia y <span className="text-gold-400">Contención</span>
            </h2>
            
            <div className="space-y-6 text-slate-300 leading-relaxed font-light text-lg">
              <p>
                En Synapsis Ancestral, entendemos que la medicina es solo una parte de la ecuación. La otra parte fundamental es <strong className="text-gold-200 font-medium">quién sostiene el espacio</strong>.
              </p>
              <p>
                Nuestro facilitador principal cuenta con años de experiencia en el estudio y aplicación de herramientas etnobotánicas, combinando el profundo respeto por el linaje tradicional con un enfoque terapéutico moderno e integrativo.
              </p>
              <p>
                Este camino no se trata de "viajar", sino de <strong className="text-gold-200 font-medium">regresar a casa</strong>. Te acompañamos con ética, seguridad y calidez humana en cada paso de tu transformación.
              </p>
            </div>

            <div className="mt-10 flex flex-col md:flex-row items-center md:items-start gap-6">
                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <span className="block text-2xl font-bold text-gold-500 font-serif">10+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Años Exp.</span>
                    </div>
                    <div className="h-8 w-px bg-white/10"></div>
                     <div className="text-left">
                        <span className="block text-2xl font-bold text-gold-500 font-serif">500+</span>
                        <span className="text-xs text-slate-500 uppercase tracking-wider">Ceremonias</span>
                    </div>
                </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
