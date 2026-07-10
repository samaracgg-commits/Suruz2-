/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dumbbell, Video, Download } from 'lucide-react';
import { SERVICES } from '../data';

interface ServicesProps {
  onOpenBooking: () => void;
  onOpenDownload: () => void;
  onSelectCoaching: () => void;
}

export default function Services({ onOpenBooking, onOpenDownload, onSelectCoaching }: ServicesProps) {
  // Map icons to index or id
  const getIcon = (id: string) => {
    switch (id) {
      case 'online-coaching':
        return <Dumbbell className="w-8 h-8 text-brand-red shrink-0" />;
      case 'assessment-call':
        return <Video className="w-8 h-8 text-brand-yellow shrink-0" />;
      case 'free-routines':
        return <Download className="w-8 h-8 text-gray-400 shrink-0" />;
      default:
        return <Dumbbell className="w-8 h-8 text-brand-red shrink-0" />;
    }
  };

  const handleCtaClick = (id: string) => {
    if (id === 'online-coaching') {
      onSelectCoaching();
    } else if (id === 'assessment-call') {
      onOpenBooking();
    } else if (id === 'free-routines') {
      onOpenDownload();
    }
  };

  return (
    <section id="servicios" className="py-24 bg-[#0b0b0b] relative">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Title */}
        <div className="text-center space-y-3">
          <h2 className="font-bebas text-4xl sm:text-5xl tracking-wide text-white uppercase">Servicios</h2>
          <div className="w-20 h-1 bg-brand-red mx-auto" />
        </div>

        {/* 3 Columns Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((serv) => {
            const isRed = serv.variant === 'red';
            const isYellow = serv.variant === 'yellow';

            return (
              <div
                id={`service-card-${serv.id}`}
                key={serv.id}
                className="bg-[#121212] border border-[#2d2d2d] rounded-sm p-8 flex flex-col justify-between hover:border-gray-500 transition-all duration-300 relative group"
              >
                {/* Accent mini bar on top for active look */}
                {isRed && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-brand-red rounded-t-sm" />
                )}
                {isYellow && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-brand-yellow rounded-t-sm" />
                )}

                <div className="space-y-6">
                  {/* Card Header row with icon and ID number */}
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-sm ${
                      isRed 
                        ? 'bg-brand-red/10' 
                        : isYellow 
                          ? 'bg-brand-yellow/10' 
                          : 'bg-white/5'
                    }`}>
                      {getIcon(serv.id)}
                    </div>
                    <span className="font-mono text-xs font-bold text-gray-500 tracking-widest">{serv.num}</span>
                  </div>

                  {/* Copy */}
                  <div className="space-y-3.5 text-left">
                    <h3 className="font-bebas text-3xl tracking-wide text-white uppercase">{serv.title}</h3>
                    <p className="text-sm text-gray-400 font-montserrat leading-relaxed font-medium min-h-[72px]">
                      {serv.description}
                    </p>
                  </div>
                </div>

                {/* Card Button footer */}
                <div className="pt-8">
                  <button
                    id={`service-cta-${serv.id}`}
                    onClick={() => handleCtaClick(serv.id)}
                    className={`w-full font-bebas text-xl font-bold tracking-wider py-3.5 rounded-sm uppercase transition-all duration-300 cursor-pointer ${
                      isRed
                        ? 'bg-brand-red text-white hover:bg-red-700 shadow-md shadow-brand-red/10'
                        : isYellow
                          ? 'border-2 border-brand-yellow text-brand-yellow bg-transparent hover:bg-brand-yellow/10'
                          : 'bg-[#2a2a2a] hover:bg-[#333333] text-white border border-[#3d3d3d]'
                    }`}
                  >
                    {serv.ctaText}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
