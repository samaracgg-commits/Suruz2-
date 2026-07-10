/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FileText, Download } from 'lucide-react';
import { FREE_RESOURCES } from '../data';

interface ResourcesProps {
  onOpenDownload: (resourceId: string) => void;
}

export default function Resources({ onOpenDownload }: ResourcesProps) {
  return (
    <section id="recursos" className="py-24 bg-[#0b0b0b] relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Title */}
        <div className="text-center space-y-3">
          <h2 className="font-bebas text-4xl sm:text-5xl tracking-wide text-white uppercase">RECURSOS GRATUITOS</h2>
          <div className="w-20 h-1 bg-brand-yellow mx-auto" />
        </div>

        {/* 3 Columns Grid representing the PDF download cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FREE_RESOURCES.map((res, index) => {
            // Apply different accent designs corresponding to the image's layout
            const isRed = index === 0;
            const isYellow = index === 1;

            return (
              <div
                id={`resource-card-${res.id}`}
                key={res.id}
                className="bg-[#121212] border border-[#232323] hover:border-gray-500 rounded-sm p-8 flex flex-col justify-between transition-all duration-300 relative group text-left"
              >
                {/* Decorative brackets styled according to the high-contrast aesthetic */}
                {isRed && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
                )}
                {isYellow && (
                  <div className="absolute left-0 bottom-0 right-0 h-1 bg-brand-yellow" />
                )}
                {!isRed && !isYellow && (
                  <div className="absolute top-0 right-0 w-1 h-12 bg-gray-600" />
                )}

                <div className="space-y-6">
                  {/* Icon and PDF Label */}
                  <div className="flex items-center space-x-3 text-brand-red">
                    <FileText className="w-8 h-8" />
                    <span className="font-mono text-xs font-bold text-gray-500 tracking-wider">PDF PROTOCOL</span>
                  </div>

                  {/* Title and descriptions */}
                  <div className="space-y-2.5">
                    <h3 className="font-bebas text-2xl sm:text-3xl tracking-wide text-white group-hover:text-brand-yellow transition-colors uppercase">
                      {res.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-montserrat leading-relaxed font-medium">
                      {res.subtitle}
                    </p>
                  </div>
                </div>

                {/* Download link trigger */}
                <div className="pt-8">
                  <button
                    id={`resource-download-btn-${res.id}`}
                    onClick={() => onOpenDownload(res.id)}
                    className="inline-flex items-center space-x-2 text-white hover:text-brand-yellow font-bebas text-lg tracking-widest relative group pb-1.5 cursor-pointer uppercase"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>DESCARGAR PDF</span>
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-white/30 group-hover:bg-brand-yellow transition-all duration-300" />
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
