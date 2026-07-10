/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle } from 'lucide-react';
import { IMAGES } from '../data';

export default function Philosophy() {
  const points = [
    'Movilidad funcional',
    'Fuerza',
    'Flexibilidad',
  ];

  const handleScrollToMethod = () => {
    const element = document.querySelector('#servicios');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="sobre-mi" className="py-24 bg-[#0e0e0e] border-y border-[#1c1c1c] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Column - Stylized Photo frame with red and yellow bracket highlights */}
        <div className="lg:col-span-5 relative flex justify-center order-last lg:order-first mt-8 lg:mt-0">
          <div className="relative w-full max-w-[380px] aspect-square rounded-sm overflow-hidden bg-[#151515] shadow-2xl">
            <img
              src={IMAGES.philosophyTraining}
              alt="High-Performance Biomechanics Mobility training"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-102"
            />
            {/* Visual dark screen overlay */}
            <div className="absolute inset-0 bg-black/10" />
          </div>

          {/* Aggressive stylistic border corners as requested */}
          {/* Top-Left red bracket */}
          <div className="absolute -top-4 -left-4 w-16 h-16 border-t-4 border-l-4 border-brand-red pointer-events-none" />
          {/* Bottom-Right yellow bracket */}
          <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-4 border-r-4 border-brand-yellow pointer-events-none" />
        </div>

        {/* Right Column - Philosophy copy text */}
        <div className="lg:col-span-7 text-left space-y-6">
          <div className="flex items-center space-x-3">
            <div className="w-1.5 h-8 bg-brand-red" />
            <h2 className="font-bebas text-4xl sm:text-5xl tracking-wide text-white uppercase">FILOSOFÍA DE MOVIMIENTO</h2>
          </div>

          {/* Big Quote Block */}
          <div className="border-l-2 border-brand-yellow/30 pl-5 space-y-2.5">
            <p className="font-inter italic text-lg sm:text-xl text-brand-yellow font-medium">
              "Si buscas compromiso real y resultados duraderos, estás en el lugar correcto.  ¡Vamos a entrenar de verdad!"
            </p>
          </div>

          {/* Subtext Paragraph */}
          <p className="text-sm sm:text-base text-gray-300 font-montserrat leading-relaxed font-medium">
            Soy Su Ruz, entrenadora personal con más de 20 años de experiencia y directora de Fulltraining. Me apasiona ver cómo las personas transforman su día a día o potencian su rendimiento deportivo a través del movimiento.
          </p>

          {/* Bullet checkpoints */}
          <div className="space-y-3.5 pt-2">
            {points.map((point, idx) => (
              <div key={idx} className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-brand-red shrink-0" />
                <span className="text-sm sm:text-base text-gray-200 font-inter font-semibold">{point}</span>
              </div>
            ))}
          </div>

          {/* Trigger button */}
          <div className="pt-4">
            <button
              id="philosophy-method-trigger"
              onClick={handleScrollToMethod}
              className="inline-flex items-center font-bebas text-xl text-white hover:text-brand-yellow transition-colors relative group py-1 cursor-pointer"
            >
              <span className="tracking-widest uppercase">CONOCE MI MÉTODO</span>
              {/* Animated underlining */}
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-red group-hover:bg-brand-yellow transition-all duration-300" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
