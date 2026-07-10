/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Flame, Calendar, Download } from 'lucide-react';
import { IMAGES } from '../data';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenDownload: () => void;
}

export default function Hero({ onOpenBooking, onOpenDownload }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0a0a0a]">
      {/* Background Subtle Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,#D9042912,transparent_45%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0b0b0b] to-transparent" />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column - Hero Core Text & Actions */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2.5 bg-brand-red/10 border border-brand-red/30 px-3.5 py-1.5 rounded-sm">
            <Flame className="w-4 h-4 text-brand-red animate-pulse" />
            <span className="text-[10px] font-bold text-gray-200 uppercase tracking-widest font-inter">
              Entrenamiento personalizado
            </span>
          </div>

          {/* Wall of Text Typography */}
          <div className="space-y-3">
            <h1 className="font-bebas text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tight uppercase">
              <span className="block text-white">
                MUÉVETE <span className="text-gray-500 font-normal italic">MEJOR.</span>
              </span>
              <span className="block text-brand-red">
                HAZTE MÁS FUERTE.
              </span>
              <span className="block text-brand-yellow">
                TRANSFORMA TU CUERPO.
              </span>
            </h1>

            {/* Subtitle */}
            <div className="flex items-start space-x-4 max-w-xl pt-2">
              <div className="w-10 h-0.5 bg-brand-red mt-3.5 shrink-0" />
              <p className="text-sm sm:text-base text-gray-300 font-montserrat leading-relaxed font-medium">
                Entrenamiento online especializado en mejorar la movilidad funcional, la fuerza y la flexibilidad. Diseñado de forma personalizada, sin límite de edad.
              </p>
            </div>
          </div>

          {/* Core Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              id="hero-booking-trigger"
              onClick={onOpenBooking}
              className="bg-brand-red text-white font-bebas text-xl font-bold tracking-wider px-8 py-4 rounded-sm hover:bg-red-700 transition-all uppercase flex items-center justify-center space-x-2 shadow-[0_0_30px_rgba(217,4,41,0.15)] cursor-pointer"
            >
              <Calendar className="w-5 h-5" />
              <span>RESERVA UNA VIDEOLLAMADA</span>
            </button>

            <button
              id="hero-download-trigger"
              onClick={onOpenDownload}
              className="border-2 border-white/80 hover:border-brand-yellow text-white hover:text-brand-yellow font-bebas text-xl font-bold tracking-wider px-8 py-3.5 rounded-sm bg-transparent hover:bg-white/5 transition-all uppercase flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Download className="w-5 h-5 animate-bounce" />
              <span>DESCARGA RUTINA FREE</span>
            </button>
          </div>

          {/* Premium stats panel */}
          <div className="grid grid-cols-3 gap-4 pt-10 border-t border-[#1e1e1e] max-w-lg">
            <div>
              <p className="font-bebas text-4xl text-white tracking-wider font-bold leading-none">+500</p>
              <p className="text-[10px] font-bold text-gray-400 font-inter tracking-widest uppercase mt-1">Clientes Entrenados</p>
            </div>
            <div>
              <p className="font-bebas text-4xl text-white tracking-wider font-bold leading-none">20+</p>
              <p className="text-[10px] font-bold text-gray-400 font-inter tracking-widest uppercase mt-1">Años de Experiencia</p>
            </div>
            <div>
              <p className="font-bebas text-4xl text-white tracking-wider font-bold leading-none">100%</p>
              <p className="text-[10px] font-bold text-gray-400 font-inter tracking-widest uppercase mt-1">Planes Personalizados</p>
            </div>
          </div>

        </div>

        {/* Right Column - Beautiful Cinematic Portrait with fade out boundaries */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
          <div className="relative w-full max-w-[380px] aspect-[3/4] overflow-hidden rounded-md border border-[#2d2d2d] bg-[#121212] group shadow-2xl">
            {/* Visual design overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/25 to-transparent z-10" />
            
            <img
              src={IMAGES.trainerPortrait}
              alt="Su Ruz Athletic Trainer Portrait"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-102"
            />
            
            {/* Ambient indicator lights */}
            <div className="absolute top-4 right-4 z-20 flex items-center space-x-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-sm text-[8.5px] font-mono tracking-wider font-bold text-brand-yellow border border-brand-yellow/20">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow animate-ping" />
              <span>SU RUZ • ENTRENADORA</span>
            </div>
          </div>

          {/* Decorative design brackets in margins */}
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand-red opacity-60 pointer-events-none hidden sm:block" />
          <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand-yellow opacity-60 pointer-events-none hidden sm:block" />
        </div>

      </div>
    </section>
  );
}
