import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Plus, X, Sparkles, Share2 } from 'lucide-react';

interface Medicine {
  id: string;
  name: string;
  scientificName: string;
  tagline: string;
  focus: string;
  idealFor: string;
  image: string;
  colSpan: string;
}

const medicines: Medicine[] = [
  {
    id: 'cacao',
    name: 'Cacao',
    scientificName: 'Theobroma cacao',
    tagline: 'El Corazón Abierto',
    focus: 'Apertura del corazón, compasión y meditación activa.',
    idealFor: 'Iniciarse en el camino, sanar heridas emocionales, práctica regular.',
    image: 'https://images.unsplash.com/photo-1730766450751-070098b86214?q=80&w=1000&auto=format&fit=crop', // Cacao beans
    colSpan: 'md:col-span-1'
  },
  {
    id: 'cannabis',
    name: 'Santa María',
    scientificName: 'Cannabis Sativa/Indica',
    tagline: 'Hierba de la Visión',
    focus: 'Introspección profunda y alivio de estrés.',
    idealFor: 'Ansiedad profunda, exploración meditativa.',
    image: 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=1000&auto=format&fit=crop', // Cannabis leaf artistic
    colSpan: 'md:col-span-1'
  },
  {
    id: 'hongos',
    name: 'Hongos Psilocibe',
    scientificName: 'Psilocybe spp.',
    tagline: 'El Espejo de la Consciencia',
    focus: 'Disolución del ego y reconexión con la naturaleza.',
    idealFor: 'Sanar patrones emocionales, expansión de consciencia.',
    image: 'https://images.unsplash.com/photo-1512595765784-5ebad80772a3?q=80&w=1000&auto=format&fit=crop', // Mushrooms
    colSpan: 'md:col-span-2'
  },
  {
    id: 'sanpedro',
    name: 'San Pedro',
    scientificName: 'Huachuma',
    tagline: 'El Maestro de la Verdad',
    focus: 'Medicina de "amplificación" para claridad mental.',
    idealFor: 'Resolver dilemas existenciales, conectar con la energía de los Andes.',
    image: 'https://images.unsplash.com/photo-1720712021619-9f2461d870a4?q=80&w=1000&auto=format&fit=crop', // Cactus
    colSpan: 'md:col-span-2'
  },
  {
    id: 'ayahuasca',
    name: 'Ayahuasca',
    scientificName: 'Banisteriopsis caapi',
    tagline: 'La Sábila del Alma',
    focus: 'Sanación profunda de traumas y patrones limitantes.',
    idealFor: 'Sanación radical, enfrentar traumas profundos.',
    image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1000&auto=format&fit=crop', // Jungle vine
    colSpan: 'md:col-span-1'
  },
  {
    id: 'changa',
    name: 'Changa',
    scientificName: 'DMT Herbal',
    tagline: 'El Portal Cósmico',
    focus: 'Experiencia visionaria intensa y breve.',
    idealFor: 'Psiconautas experimentados, búsquedas trascendentales.',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=1000&auto=format&fit=crop', // Abstract space
    colSpan: 'md:col-span-1'
  }
];

interface MedicineCardProps {
  item: Medicine;
  index: number;
  isActive: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const MedicineCard: React.FC<MedicineCardProps> = ({ item, index, isActive, onOpen, onClose }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  // Parallax Logic
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareData = {
      title: `Synapsis Ancestral - ${item.name}`,
      text: `Descubre la medicina ${item.name} (${item.scientificName}) en Synapsis Ancestral: "${item.tagline}"`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
        alert('Enlace copiado al portapapeles');
      }
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1] 
      }}
      className={`relative group rounded-2xl overflow-hidden shadow-2xl ${item.colSpan}`}
    >
      {/* Parallax Background Container */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute inset-0 h-[120%] -top-[10%] w-full"
        >
          {/* Hover Scale Image */}
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${item.image})` }}
          />
        </motion.div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

      {/* Share Button - Top Right */}
      <motion.button
        onClick={handleShare}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="absolute top-4 right-4 z-20 p-2.5 bg-white/10 hover:bg-gold-500 text-white rounded-full backdrop-blur-md border border-white/20 transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-[-10px] group-hover:translate-y-0"
        title="Compartir"
      >
        <Share2 size={18} />
      </motion.button>

      {/* Standard Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
        <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
          <span className="text-gold-400 text-xs font-bold tracking-widest uppercase mb-1 block">
            {item.scientificName}
          </span>
          <h3 className="font-serif text-2xl md:text-3xl text-white mb-2">
            {item.name}
          </h3>
          <p className="text-slate-300 italic mb-6 text-sm font-serif">"{item.tagline}"</p>
          
          <button
            onClick={onOpen}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest text-white transition-all hover:border-gold-400 hover:text-gold-400 group-hover:bg-black/40"
          >
            <Plus size={14} />
            <span>Ver Detalles</span>
          </button>
        </div>
      </div>

      {/* Expanded Details Overlay */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-20 bg-midnight-900/95 p-6 md:p-8 flex flex-col justify-center border-2 border-gold-500/20"
          >
            <button 
              onClick={(e) => { e.stopPropagation(); onClose(); }}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/10"
            >
              <X size={20} />
            </button>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="h-full flex flex-col justify-center"
            >
              <span className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-2">{item.scientificName}</span>
              <h3 className="font-serif text-2xl md:text-3xl text-white mb-6">{item.name}</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} className="text-gold-600" />
                    <h4 className="text-slate-200 text-sm font-bold uppercase tracking-wider">Enfoque</h4>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed pl-6 border-l border-gold-500/20">
                    {item.focus}
                  </p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} className="text-gold-600" />
                    <h4 className="text-slate-200 text-sm font-bold uppercase tracking-wider">Ideal Para</h4>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed pl-6 border-l border-gold-500/20">
                    {item.idealFor}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-gold-500/20">
                    <button 
                      onClick={() => window.location.href = `https://wa.me/593996397537?text=Hola, me interesa información sobre la ceremonia de ${item.name}`}
                      className="w-full md:w-auto px-8 py-3 bg-gold-600 hover:bg-gold-500 text-midnight-900 font-bold rounded-full shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-2"
                    >
                      <Plus size={18} className="rotate-45" />
                      <span>Consultar por esta Medicina</span>
                    </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const MedicineCatalog: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="medicinas" className="py-24 px-6 container mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-serif text-3xl md:text-5xl text-slate-100 mb-4">
          Catálogo de <span className="text-gold-400">Medicinas</span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Cada medicina es un maestro con una vibración única. Exploramos estas herramientas con el máximo respeto a su origen y propósito.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[350px]">
        {medicines.map((item, index) => (
          <MedicineCard 
            key={item.id}
            item={item}
            index={index}
            isActive={activeId === item.id}
            onOpen={() => setActiveId(item.id)}
            onClose={() => setActiveId(null)}
          />
        ))}
      </div>
    </section>
  );
};