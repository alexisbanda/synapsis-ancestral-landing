import React from 'react';
import { Mail, Phone, Leaf, Instagram, Facebook, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-midnight-950 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
          
          {/* Brand & Socials */}
          <div className="space-y-6">
             <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                    <Leaf className="w-6 h-6 text-gold-500" />
                    <span className="font-serif text-xl font-bold text-slate-100">
                      Synapsis Ancestral
                    </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Honrando la tradición, protegiendo tu presente. Somos puentes entre la sabiduría antigua y la consciencia moderna.
                </p>
             </div>

             {/* Social Media Buttons */}
             <div className="flex gap-4">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:bg-gold-500 hover:text-midnight-900 transition-all duration-300 border border-white/10 hover:scale-110 hover:shadow-[0_0_15px_rgba(217,119,6,0.4)]"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:bg-gold-500 hover:text-midnight-900 transition-all duration-300 border border-white/10 hover:scale-110 hover:shadow-[0_0_15px_rgba(217,119,6,0.4)]"
                >
                  <Facebook size={20} />
                </a>
                <a 
                  href="https://youtube.com" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:bg-gold-500 hover:text-midnight-900 transition-all duration-300 border border-white/10 hover:scale-110 hover:shadow-[0_0_15px_rgba(217,119,6,0.4)]"
                >
                  <Youtube size={20} />
                </a>
             </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg text-gold-200 mb-6 border-b border-white/10 pb-2 inline-block">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-slate-300 hover:text-gold-400 transition-colors group">
                <div className="p-2 bg-white/5 rounded-full group-hover:bg-gold-500/20 transition-colors">
                  <Phone size={16} />
                </div>
                <a href="https://wa.me/593996397537" target="_blank" rel="noreferrer">+593 99 639 7537</a>
              </li>
              <li className="flex items-center gap-3 text-slate-300 hover:text-gold-400 transition-colors group">
                <div className="p-2 bg-white/5 rounded-full group-hover:bg-gold-500/20 transition-colors">
                  <Phone size={16} />
                </div>
                <a href="https://wa.me/593982026223" target="_blank" rel="noreferrer">+593 98 202 6223</a>
              </li>
              <li className="flex items-center gap-3 text-slate-300 hover:text-gold-400 transition-colors group">
                <div className="p-2 bg-white/5 rounded-full group-hover:bg-gold-500/20 transition-colors">
                  <Mail size={16} />
                </div>
                <a href="mailto:synapsisancestral@gmail.com">synapsisancestral@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Legal/Disclaimer */}
          <div>
            <h3 className="font-serif text-lg text-red-300/80 mb-6 border-b border-white/10 pb-2 inline-block">Nota Importante</h3>
            <div className="bg-red-900/10 border border-red-900/20 p-4 rounded-lg">
              <p className="text-xs text-slate-400 leading-relaxed text-justify">
                <strong>DISCLAIMER:</strong> Este trabajo no sustituye el diagnóstico o tratamiento médico o psicológico convencional. Es fundamental informar sobre cualquier condición de salud física o mental preexistente. No trabajamos con personas bajo efectos de medicación psiquiátrica incompatible sin supervisión.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-slate-500 text-sm">
          <p className="mb-4 max-w-4xl mx-auto text-xs leading-relaxed opacity-60">
            * Descargo de Responsabilidad: Synapsis Ancestral opera bajo el marco de uso tradicional y terapéutico de medicinas etnobotánicas. 
            Este trabajo NO sustituye el diagnóstico ni el tratamiento médico psiquiátrico convencional. 
            Nos reservamos el derecho de admisión basado en la evaluación de salud inicial para garantizar la seguridad de todos los participantes.
          </p>
          <p>© {new Date().getFullYear()} Synapsis Ancestral. Todos los derechos reservados. Ecuador.</p>
        </div>
      </div>
    </footer>
  );
};