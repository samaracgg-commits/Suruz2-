/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-[#0e0e0e] border-y border-[#1c1c1c]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Slanted italic section title */}
        <div className="text-center space-y-3">
          <h2 className="font-bebas text-4xl sm:text-5xl italic tracking-wide text-white uppercase">
            LO QUE DICEN NUESTROS CLIENTES
          </h2>
          <div className="w-20 h-1 bg-brand-red mx-auto" />
        </div>

        {/* Reviews Cards Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {TESTIMONIALS.map((test) => (
            <div
              id={`testimonial-card-${test.id}`}
              key={test.id}
              className="bg-[#121212] border border-[#232323] rounded-sm p-8 flex flex-col justify-between relative overflow-hidden shadow-xl"
            >
              {/* Backglow visual detail */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-yellow/5 blur-2xl rounded-full" />

              <div className="space-y-6">
                {/* 5 Stars Rating Indicator */}
                <div className="flex items-center space-x-1">
                  {[...Array(test.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-brand-yellow fill-brand-yellow shrink-0" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-gray-300 font-montserrat leading-relaxed font-medium">
                  {test.text}
                </p>
              </div>

              {/* Author footer card row */}
              <div className="pt-8 border-t border-[#1c1c1c] mt-8 flex items-center space-x-4">
                {/* Author Avatar circle block */}
                <div className="w-11 h-11 rounded-full bg-[#202020] border border-[#303030] flex items-center justify-center text-brand-yellow font-bebas text-lg shrink-0">
                  {test.avatarLetter}
                </div>
                
                {/* Author copy info */}
                <div>
                  <h4 className="font-bebas text-lg text-white tracking-wide uppercase">{test.author}</h4>
                  <p className="text-[10px] text-gray-500 font-inter font-bold tracking-widest uppercase">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
