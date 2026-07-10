/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, Flame } from 'lucide-react';
import { MOBILITY_LIBRARY } from '../data';
import { MobilityExercise } from '../types';

interface MobilityLibraryProps {
  onSelectExercise: (exercise: MobilityExercise) => void;
}

export default function MobilityLibrary({ onSelectExercise }: MobilityLibraryProps) {
  return (
    <section id="libreria" className="py-24 bg-[#0e0e0e] border-t border-[#1c1c1c]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between text-left gap-4 pb-4 border-b border-[#1c1c1c]">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5">
              <span className="w-2 h-6 bg-brand-yellow" />
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-inter">VÍDEOS TUTORIALES</p>
            </div>
            <h2 className="font-bebas text-4xl sm:text-5xl tracking-wide text-white uppercase">LIBRERÍA DE MOVIMIENTO</h2>
          </div>
          <p className="text-xs text-gray-400 font-inter max-w-sm">
            Haz clic en cualquiera de las guías de activación para abrir el **reproductor interactivo** con cronómetro integrado.
          </p>
        </div>

        {/* Mobility Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOBILITY_LIBRARY.map((exercise) => (
            <button
              id={`exercise-card-${exercise.id}`}
              key={exercise.id}
              onClick={() => onSelectExercise(exercise)}
              className="w-full text-left bg-[#121212] border border-[#232323] hover:border-brand-red rounded-sm overflow-hidden group transition-all duration-300 flex flex-col justify-between relative"
            >
              <div className="space-y-4">
                {/* Image container with hover overlays */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#181818]">
                  <img
                    src={exercise.image}
                    alt={exercise.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  {/* Dark mask gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  
                  {/* Play icon button centered overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/45 backdrop-blur-[2px]">
                    <div className="p-4 bg-brand-red rounded-full text-white shadow-xl scale-90 group-hover:scale-100 transition-all duration-300">
                      <Play className="w-6 h-6 fill-white" />
                    </div>
                  </div>

                  {/* Level tag */}
                  <span className="absolute bottom-3 left-3 text-[9px] font-bold font-inter bg-black/60 text-brand-yellow px-2.5 py-1 border border-brand-yellow/20 rounded-sm">
                    {exercise.level}
                  </span>
                </div>

                {/* Card copy text details */}
                <div className="p-5 space-y-2 text-left">
                  <h3 className="font-bebas text-2xl tracking-wide text-white group-hover:text-brand-red transition-colors uppercase">{exercise.title}</h3>
                  <p className="text-xs text-gray-400 font-montserrat font-medium leading-relaxed line-clamp-2 min-h-[32px]">
                    {exercise.description}
                  </p>
                </div>
              </div>

              {/* Bottom stats row */}
              <div className="px-5 pb-5 pt-3 border-t border-[#1a1a1a] flex items-center justify-between text-[10px] font-bold tracking-wider font-inter text-gray-400">
                <span className="flex items-center gap-1.5 uppercase text-gray-500">
                  <Flame className="w-3.5 h-3.5 text-brand-red" /> {exercise.level === 'ACTIVACIÓN' ? 'CALENTAMIENTO' : 'MOVILIDAD'}
                </span>
                <span className="font-mono text-brand-yellow">{exercise.duration}</span>
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
