/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import ScrollReveal from './ScrollReveal';

export default function CorporateVisionMission() {
  return (
    <section className="w-full bg-[#0B1322] border-b border-[#263448] py-12 sm:py-16 lg:py-24 min-h-[100svh] flex flex-col justify-center relative overflow-hidden" id="corporate-vision-mission">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-10 lg:space-y-14 relative z-10 w-full">
        
        {/* Two-Column Editorial Composition: Vision (Left) & Mission (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          
          {/* LEFT — VISION CARD */}
          <ScrollReveal direction="up" delay={180} className="h-full">
            <div className="p-7 sm:p-9 lg:p-12 min-h-[250px] sm:min-h-[280px] bg-[#111C2E] border border-[#263448] border-l-4 border-l-red-600 rounded-2xl shadow-lg hover:border-slate-600 transition-colors duration-300 flex flex-col justify-between space-y-5 sm:space-y-6 relative overflow-hidden group h-full">
              <div className="flex items-center gap-2 relative z-10">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="text-xs font-bold text-red-400 tracking-wide">
                  Our Vision
                </span>
              </div>
              
              <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold text-white leading-relaxed sm:leading-tight font-heading tracking-tight relative z-10 my-auto">
                To be a trusted Indian manufacturer of two-wheeler suspension systems, built on consistent quality and dependable supply.
              </h2>
            </div>
          </ScrollReveal>

          {/* RIGHT — MISSION CARD */}
          <ScrollReveal direction="up" delay={400} className="h-full">
            <div className="p-7 sm:p-9 lg:p-12 min-h-[250px] sm:min-h-[280px] bg-[#111C2E] border border-[#263448] border-l-4 border-l-slate-400 rounded-2xl shadow-lg hover:border-slate-600 transition-colors duration-300 flex flex-col justify-between space-y-5 sm:space-y-6 relative overflow-hidden group h-full">
              <div className="flex items-center gap-2 relative z-10">
                <span className="w-2 h-2 rounded-full bg-slate-300" />
                <span className="text-xs font-bold text-slate-300 tracking-wide">
                  Our Mission
                </span>
              </div>
              
              <p className="text-sm sm:text-base lg:text-xl font-medium text-slate-200 leading-relaxed font-sans relative z-10 my-auto">
                To manufacture durable shock absorbers with strict process control and reliable testing—supporting dealers, distributors, and workshops across India.
              </p>
            </div>
          </ScrollReveal>

        </div>

        {/* Bottom Brand Statement Banner */}
        <ScrollReveal direction="up" delay={400}>
          <div className="pt-6 sm:pt-10 border-t border-[#263448] flex flex-col items-center justify-center text-center space-y-3">
            {/* Clean MD AUTOTECH Text Header */}
            <span className="text-xs font-bold tracking-widest text-[#AAB4C2] block">
              MD AUTOTECH
            </span>

            {/* Flanked Tagline */}
            <div className="flex items-center justify-center gap-4 w-full max-w-sm sm:max-w-md mx-auto">
              <div className="h-[1px] bg-[#263448] flex-1" />
              <p className="text-lg sm:text-2xl font-heading font-extrabold text-[#F5F7FA] italic tracking-tight whitespace-nowrap">
                Ride with Confidence.
              </p>
              <div className="h-[1px] bg-[#263448] flex-1" />
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
