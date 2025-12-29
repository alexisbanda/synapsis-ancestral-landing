import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check, AlertCircle } from 'lucide-react';

interface FormData {
  name: string;
  age: string;
  whatsapp: string;
  email: string;
  heartConditions: string;
  bloodPressure: string;
  mentalHealth: string;
  medication: string;
  motivation: string;
  consent: boolean;
}

const INITIAL_DATA: FormData = {
  name: '',
  age: '',
  whatsapp: '',
  email: '',
  heartConditions: 'No',
  bloodPressure: 'Normal',
  mentalHealth: '',
  medication: '',
  motivation: '',
  consent: false,
};

export const HealthAssessmentForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const totalSteps = 4;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: checked }));
  };

  const validateStep = (currentStep: number) => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.age && formData.whatsapp && formData.email;
      case 2:
        return formData.mentalHealth && formData.medication; // others have defaults
      case 3:
        return formData.motivation.length > 20;
      case 4:
        return formData.consent;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => Math.min(prev + 1, totalSteps));
      setError('');
    } else {
      setError('Por favor completa todos los campos requeridos para continuar.');
    }
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    
    try {
        const body = new URLSearchParams();
        body.append('form-name', 'health-assessment');
        Object.entries(formData).forEach(([key, value]) => {
            body.append(key, value.toString());
        });

        await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: body.toString(),
        });
        
        setIsSuccess(true);
    } catch (err) {
        setError('Hubo un error al enviar el formulario. Por favor intenta de nuevo.');
    } finally {
        setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-green-500" />
        </div>
        <h3 className="text-2xl font-serif text-gold-400 mb-2">¡Evaluación Enviada!</h3>
        <p className="text-slate-300">Gracias por completar tu pre-evaluación. Nos pondremos en contacto contigo pronto vía WhatsApp.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2 text-xs font-medium text-slate-400 uppercase tracking-wider">
          <span>Progreso</span>
          <span>Paso {step} de {totalSteps}</span>
        </div>
        <div className="h-2 bg-midnight-800 rounded-full overflow-hidden border border-white/5">
          <motion.div
            className="h-full bg-gradient-to-r from-gold-600 to-gold-400"
            initial={{ width: 0 }}
            animate={{ width: `${(step / totalSteps) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <form 
        name="health-assessment" 
        data-netlify="true" 
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <input type="hidden" name="form-name" value="health-assessment" />

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h3 className="font-serif text-xl text-white mb-4">Información Básica</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputGroup label="Nombre Completo" name="name" value={formData.name} onChange={handleChange} placeholder="Tu nombre" />
                <InputGroup label="Edad" name="age" type="number" value={formData.age} onChange={handleChange} placeholder="Ej. 35" />
              </div>
              <InputGroup label="WhatsApp (con código de país)" name="whatsapp" value={formData.whatsapp} onChange={handleChange} placeholder="+593 99..." />
              <InputGroup label="Correo Electrónico" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="tucorreo@ejemplo.com" />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h3 className="font-serif text-xl text-white mb-4">Evaluación Física y Mental</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-1">
                    <label className="text-sm text-gold-200/80">Condiciones Cardíacas</label>
                    <select name="heartConditions" value={formData.heartConditions} onChange={handleChange} className="w-full bg-midnight-800 border border-gold-500/20 rounded-lg p-3 text-slate-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all">
                        <option value="No">No</option>
                        <option value="Si">Sí</option>
                    </select>
                 </div>
                 <div className="space-y-1">
                    <label className="text-sm text-gold-200/80">Presión Arterial</label>
                    <select name="bloodPressure" value={formData.bloodPressure} onChange={handleChange} className="w-full bg-midnight-800 border border-gold-500/20 rounded-lg p-3 text-slate-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all">
                        <option value="Normal">Normal</option>
                        <option value="Alta">Alta</option>
                        <option value="Baja">Baja</option>
                    </select>
                 </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm text-gold-200/80">Historial de Salud Mental</label>
                <textarea 
                    name="mentalHealth" 
                    value={formData.mentalHealth} 
                    onChange={handleChange} 
                    placeholder="Describe depresión, ansiedad, psicosis o antecedentes familiares..."
                    className="w-full h-24 bg-midnight-800 border border-gold-500/20 rounded-lg p-3 text-slate-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm text-gold-200/80">Medicación Actual</label>
                <input 
                    type="text"
                    name="medication" 
                    value={formData.medication} 
                    onChange={handleChange} 
                    placeholder="Específicamente antidepresivos o ansiolíticos..."
                    className="w-full bg-midnight-800 border border-gold-500/20 rounded-lg p-3 text-slate-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all"
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h3 className="font-serif text-xl text-white mb-4">Tu Intención</h3>
              <div className="space-y-2">
                <label className="text-sm text-gold-200/80">¿Qué buscas en esta experiencia?</label>
                <p className="text-xs text-slate-500 mb-2">Sé lo más detallado posible. Esto nos ayuda a guiarte mejor.</p>
                <textarea 
                    name="motivation" 
                    value={formData.motivation} 
                    onChange={handleChange} 
                    placeholder="Escribe aquí tu motivación, la medicina que te llama la atención y tus expectativas..."
                    className="w-full h-40 bg-midnight-800 border border-gold-500/20 rounded-lg p-3 text-slate-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all resize-none"
                />
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="font-serif text-xl text-white mb-4">Consentimiento Informado</h3>
              
              <div className="bg-orange-900/10 border border-orange-500/20 p-4 rounded-lg">
                <div className="flex gap-3">
                    <AlertCircle className="shrink-0 text-orange-400 w-5 h-5 mt-0.5" />
                    <p className="text-xs text-orange-200/80 leading-relaxed">
                        Este trabajo NO sustituye el tratamiento médico, psiquiátrico ni psicológico. Las medicinas ancestrales no son una "cura mágica", sino herramientas de autoconocimiento. Al continuar, declaras que la información proporcionada es verdadera y completa, asumiendo la responsabilidad de tu proceso.
                    </p>
                </div>
              </div>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center">
                    <input 
                        type="checkbox" 
                        name="consent" 
                        checked={formData.consent} 
                        onChange={handleCheckboxChange} 
                        className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-gold-500/30 bg-midnight-800 checked:bg-gold-500 transition-all"
                    />
                     <Check className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 text-midnight-900 opacity-0 peer-checked:opacity-100 pointer-events-none" />
                </div>
                <span className="text-slate-300 text-sm group-hover:text-gold-200 transition-colors select-none pt-0.5">
                    He leído, comprendo y acepto los términos. Declaro decir la verdad.
                </span>
              </label>
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
            <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-red-400 text-xs text-center bg-red-900/10 p-2 rounded"
            >
                {error}
            </motion.p>
        )}

        <div className="flex justify-between pt-4 border-t border-white/5">
            {step > 1 ? (
                <button 
                    type="button" 
                    onClick={prevStep}
                    className="flex items-center gap-2 text-slate-400 hover:text-white px-4 py-2 rounded-lg transition-colors"
                >
                    <ChevronLeft size={20} />
                    Atrás
                </button>
            ) : (
                <div></div> // Spacer
            )}

            {step < totalSteps ? (
                <button 
                    type="button" 
                    onClick={nextStep}
                    className="flex items-center gap-2 bg-gold-600 hover:bg-gold-500 text-midnight-900 font-bold px-6 py-2 rounded-full transition-all shadow-[0_0_15px_rgba(217,119,6,0.3)] hover:shadow-[0_0_20px_rgba(217,119,6,0.5)] active:scale-95"
                >
                    Siguiente
                    <ChevronRight size={20} />
                </button>
            ) : (
                <button 
                    type="submit" 
                    disabled={isSubmitting || !formData.consent}
                    className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold px-8 py-2 rounded-full transition-all shadow-[0_0_15px_rgba(22,163,74,0.3)] hover:shadow-[0_0_20px_rgba(22,163,74,0.5)] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? 'Enviando...' : 'Enviar Evaluación'}
                </button>
            )}
        </div>
      </form>
    </div>
  );
};

// Helper Input Component
const InputGroup = ({ label, name, type = "text", value, onChange, placeholder }: any) => (
  <div className="space-y-1">
    <label className="text-sm text-gold-200/80">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-midnight-800 border border-gold-500/20 rounded-lg p-3 text-slate-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-all placeholder:text-slate-600"
    />
  </div>
);
