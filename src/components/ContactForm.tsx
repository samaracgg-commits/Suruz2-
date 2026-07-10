/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, forwardRef, useImperativeHandle, useRef } from 'react';
import { Mail, Phone, Instagram, Youtube, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

interface ContactFormProps {
  onOpenBooking: () => void;
}

export interface ContactFormRef {
  prefillObjective: (objective: string) => void;
}

const ContactForm = forwardRef<ContactFormRef, ContactFormProps>(({ onOpenBooking }, ref) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [objective, setObjective] = useState('FUERZA Y HIPERTROFIA');
  const [level, setLevel] = useState<'PRINCIPIANTE' | 'INTERMEDIO' | 'AVANZADO'>('INTERMEDIO');
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Expose prefill method to parent component
  useImperativeHandle(ref, () => ({
    prefillObjective(obj: string) {
      setObjective(obj);
      // Scroll form container into view
      const element = document.getElementById('contacto');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      // Focus name input
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 800);
    },
  }));

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Por favor, introduce tu nombre.';
    if (!email.trim()) {
      errs.email = 'El correo es obligatorio.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Introduce un correo válido.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // Simulate server response
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setObjective('FUERZA Y HIPERTROFIA');
    setLevel('INTERMEDIO');
    setIsSubmitted(false);
    setErrors({});
  };

  // Generate automated smart feedback based on selections
  const getCustomFeedbackPlan = () => {
    if (objective === 'FUERZA Y HIPERTROFIA') {
      return {
        focus: 'Hipertrofia miofibrilar y reclutamiento de fibras de alta fatiga.',
        freq: '4-5 sesiones por semana con progresión doble estructurada.',
        advice: 'Prioriza el descanso intra-serie de 2-3 minutos en ejercicios compuestos para mantener la producción de fuerza mecánica máxima.',
      };
    } else if (objective === 'MOVILIDAD Y FLEXIBILIDAD') {
      return {
        focus: 'Optimización de cápsulas articulares y flexibilidad dinámica activa.',
        freq: 'Sesiones de activación diaria de 10-15 minutos + 2 entrenamientos profundos.',
        advice: 'Evita estiramientos pasivos fríos antes de levantar peso; enfócate en el protocolo de rotaciones articulares controladas (CARs).',
      };
    } else {
      return {
        focus: 'Estabilidad de zona media y acondicionamiento metabólico anaeróbico.',
        freq: '3-4 sesiones híbridas enfocadas en transferencia deportiva.',
        advice: 'Monitorea tu volumen semanal y mantén un registro estricto de RPE (Escala de Esfuerzo Percibido) entre 7.5 y 9.',
      };
    }
  };

  const plan = getCustomFeedbackPlan();

  return (
    <div id="contacto" className="relative">
      
      {/* 1. Slanted Red Call To Action Banner Section */}
      <div className="bg-brand-red text-white py-16 px-4 relative overflow-hidden text-center">
        {/* Slanted subtle backdrop stripes */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_50%,#000_50%,#000_75%,transparent_75%,transparent)] bg-[size:40px_40px]" />
        
        <div className="max-w-[1280px] mx-auto space-y-6 relative z-10">
          <h2 className="font-bebas text-4xl sm:text-5xl italic tracking-wide uppercase leading-tight">
            ¿QUIERES TRANSFORMAR TU CUERPO PARA MEJORAR TU CALIDAD DE VIDA?
          </h2>
          <p className="font-inter text-xs sm:text-sm font-bold tracking-widest text-white/95 uppercase max-w-2xl mx-auto">
            NO DEJES TU BIENESTAR FÍSICO AL AZAR. TOMA EL CONTROL AHORA.
          </p>
          <div className="pt-4">
            <button
              id="banner-videocall-trigger"
              onClick={onOpenBooking}
              className="bg-black hover:bg-zinc-900 text-white font-bebas text-lg sm:text-xl font-bold tracking-widest px-8 py-4 rounded-sm transition-colors uppercase shadow-xl cursor-pointer"
            >
              RESERVA TU VIDEOLLAMADA
            </button>
          </div>
        </div>
      </div>

      {/* 2. Interactive Lead Capture Form and Details Grid */}
      <div className="py-24 bg-[#0a0a0a] border-t border-[#1c1c1c]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Side: Contact Information & Pitch */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="w-1.5 h-8 bg-brand-yellow" />
                <h3 className="font-bebas text-4xl sm:text-5xl tracking-wide text-white uppercase">HABLEMOS DE TU PROGRESO</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-300 font-montserrat leading-relaxed font-medium">
                Rellena el formulario y me pondré en contacto contigo para evaluar cómo podemos llevar tu bienestar físico al siguiente nivel.
              </p>
            </div>

            {/* Direct Channels Cards */}
            <div className="space-y-4">
              
              {/* Email channel */}
              <div className="flex items-center space-x-4 p-4 bg-[#121212] border border-[#232323] rounded-sm">
                <div className="p-3 bg-brand-red/10 rounded-sm">
                  <Mail className="w-5 h-5 text-brand-red" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 font-inter tracking-widest uppercase">EMAIL DIRECTO</p>
                  <a href="mailto:contacto@suruzfulltraining.com" className="text-sm sm:text-base font-semibold font-montserrat text-white hover:text-brand-red transition-colors">
                    contacto@suruzfulltraining.com
                  </a>
                </div>
              </div>

              {/* Whatsapp channel */}
              <div className="flex items-center space-x-4 p-4 bg-[#121212] border border-[#232323] rounded-sm">
                <div className="p-3 bg-green-500/10 rounded-sm">
                  <Phone className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-500 font-inter tracking-widest uppercase">WHATSAPP COACHING</p>
                  <a href="https://wa.me/34600000000" target="_blank" rel="noreferrer" className="text-sm sm:text-base font-semibold font-montserrat text-white hover:text-green-400 transition-colors">
                    +34 600 000 000
                  </a>
                </div>
              </div>

            </div>

            {/* Social details list */}
            <div className="flex items-center space-x-6 pt-4 text-xs font-bold font-inter tracking-widest">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-brand-red" />
                <span>INSTAGRAM</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4 text-brand-red" />
                <span>YOUTUBE</span>
              </a>
            </div>
          </div>

          {/* Right Side: Interactive Card Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#121212] border border-[#2d2d2d] rounded-sm p-8 shadow-2xl relative">
              
              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  {/* Row 1: Personal Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-inter mb-2">NOMBRE COMPLETO</label>
                      <input
                        id="contact-form-name"
                        ref={nameInputRef}
                        type="text"
                        placeholder="EJ. JUAN PÉREZ"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full bg-[#090909] border ${errors.name ? 'border-brand-red' : 'border-[#232323]'} text-white py-3 px-4 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red`}
                      />
                      {errors.name && <p className="mt-1 text-xs text-brand-red font-inter">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-inter mb-2">EMAIL DE CONTACTO</label>
                      <input
                        id="contact-form-email"
                        type="email"
                        placeholder="JUAN@EMAIL.COM"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full bg-[#090909] border ${errors.email ? 'border-brand-red' : 'border-[#232323]'} text-white py-3 px-4 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red`}
                      />
                      {errors.email && <p className="mt-1 text-xs text-brand-red font-inter">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Objective Dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-inter mb-2">OBJETIVO PRINCIPAL</label>
                    <select
                      id="contact-form-objective"
                      value={objective}
                      onChange={(e) => setObjective(e.target.value)}
                      className="w-full bg-[#090909] border border-[#232323] text-white py-3 px-4 rounded-sm font-inter text-sm focus:outline-none focus:border-brand-red"
                    >
                      <option value="FUERZA Y HIPERTROFIA">FUERZA Y HIPERTROFIA</option>
                      <option value="MOVILIDAD Y FLEXIBILIDAD">MOVILIDAD Y FLEXIBILIDAD</option>
                      <option value="BIENESTAR FÍSICO DEPORTIVO">BIENESTAR FÍSICO DEPORTIVO / RESISTENCIA</option>
                      <option value="REHABILITACIÓN DE LESIONES">REHABILITACIÓN Y PREVENCIÓN</option>
                    </select>
                  </div>

                  {/* Training Level Segments Selector */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest font-inter mb-2.5">NIVEL DE ENTRENAMIENTO ACTUAL</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['PRINCIPIANTE', 'INTERMEDIO', 'AVANZADO'] as const).map((lvl) => (
                        <button
                          id={`level-btn-${lvl.toLowerCase()}`}
                          key={lvl}
                          type="button"
                          onClick={() => setLevel(lvl)}
                          className={`py-3.5 px-2 text-center border text-[11px] font-bold tracking-widest transition-all rounded-sm font-inter ${
                            level === lvl
                              ? 'bg-brand-red/10 border-brand-red text-brand-red'
                              : 'bg-[#090909] border-[#232323] text-gray-400 hover:border-gray-500'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-2">
                    <button
                      id="contact-form-submit"
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-brand-red text-white hover:bg-red-700 font-bebas text-xl font-bold tracking-widest py-4 rounded-sm transition-all uppercase flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      {isLoading ? (
                        <>
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          <span>ENVIANDO REPORTE DE INGRESO...</span>
                        </>
                      ) : (
                        <span>ENVIAR MENSAJE</span>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-6 space-y-6">
                  <div className="inline-flex items-center justify-center p-3.5 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full mb-2">
                    <CheckCircle className="w-12 h-12" />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-bebas text-3xl text-white tracking-wider">¡MENSAJE ENVIADO CON ÉXITO!</h4>
                    <p className="text-xs text-gray-400 font-inter">Hola **{name}**, responderemos a **{email}** en menos de 24 horas laborables.</p>
                  </div>

                  {/* Generated mini customized training program overview immediately in-app to satisfy strict real data requirements */}
                  <div className="bg-[#1a1a1a] border border-[#2d2d2d] rounded-sm p-5 text-left font-inter text-xs space-y-3.5 relative overflow-hidden">
                    <div className="absolute right-0 top-0 h-full w-1 bg-brand-yellow" />
                    
                    <p className="text-[10px] font-bold text-brand-yellow uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-yellow" /> ESTRATEGIA INICIAL RECOMENDADA
                    </p>
                    
                    <div className="space-y-2 text-gray-300">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Enfoque Fisiológico:</p>
                        <p className="font-medium">{plan.focus}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Frecuencia Semanal Sugerida:</p>
                        <p className="font-medium">{plan.freq}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Consejo del Entrenador (Su Ruz):</p>
                        <p className="font-medium text-brand-yellow">{plan.advice}</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      id="reset-contact-form"
                      onClick={resetForm}
                      className="bg-[#232323] hover:bg-[#2d2d2d] border border-[#3a3a3a] text-white font-bebas text-lg px-6 py-2.5 tracking-wider rounded-sm transition-colors uppercase"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>

    </div>
  );
});

ContactForm.displayName = 'ContactForm';

export default ContactForm;
