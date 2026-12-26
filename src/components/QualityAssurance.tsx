/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Award, CheckCircle2, FileText, ArrowRight, Layers } from 'lucide-react';
import { PROCESS_STEPS } from '../data';
import ScrollReveal from './ScrollReveal';

export default function QualityAssurance() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  return (
    <div className="w-full space-y-10 pt-5 sm:pt-7 pb-8 px-4 sm:px-8 max-w-[1440px] mx-auto relative" id="quality-assurance-view">
      <div className="relative z-10 space-y-10">
        
        {/* Official Quality Certifications Showcase Section */}
        <ScrollReveal direction="up" delay={0}>
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                Official Quality &amp; Compliance Certifications
              </h2>
            </div>

            {/* Side-by-Side Large Certificate Showcase Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              
              {/* ISO 9001:2015 Feature Card */}
              <div className="bg-white border-2 border-slate-200 hover:border-red-600 rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 bg-red-50 text-red-600 border border-red-200 tabular-nums text-xs font-bold rounded-full">
                    ISO 9001:2015 Certified
                  </span>

                  {/* Large Seal Image Container — Only the round seal flips */}
                  <div className="py-6 px-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center [perspective:800px]">
                    <div className="relative h-32 w-32 sm:h-36 sm:w-36 transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] will-change-transform">
                      <img
                        src="/iso.webp"
                        alt="ISO 9001:2015 Quality Management System Official Seal"
                        className="absolute inset-0 h-full w-full object-contain drop-shadow-md [backface-visibility:hidden]"
                      />
                      <img
                        src="/iso.webp"
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-contain drop-shadow-md [transform:rotateY(180deg)] [backface-visibility:hidden]"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 font-heading">
                      ISO 9001:2015 Quality Management
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed font-sans">
                      Certified international quality management framework governing raw material receiving, precision CNC manufacturing, calibrated gauging, and complete lot traceability.
                    </p>
                  </div>
                </div>
              </div>

              {/* IATF 16949:2016 Feature Card */}
              <div className="bg-white border-2 border-slate-200 hover:border-red-600 rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 bg-red-50 text-red-600 border border-red-200 tabular-nums text-xs font-bold rounded-full">
                    IATF 16949:2016 Compliant
                  </span>

                  {/* Large Seal Image Container — Only the round seal flips */}
                  <div className="py-6 px-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center [perspective:800px]">
                    <div className="relative h-32 w-32 sm:h-36 sm:w-36 transition-transform duration-700 ease-out [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] will-change-transform">
                      <img
                        src="/iatf.webp"
                        alt="IATF 16949 Automotive Quality Management System Official Seal"
                        className="absolute inset-0 h-full w-full object-contain drop-shadow-md [backface-visibility:hidden]"
                      />
                      <img
                        src="/iatf.webp"
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-contain drop-shadow-md [transform:rotateY(180deg)] [backface-visibility:hidden]"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900 font-heading">
                      IATF 16949 Automotive Standard
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed font-sans">
                      Global automotive industry quality technical specification emphasizing continuous improvement, defect prevention, and 100% end-of-line dynamometer damping validation.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </ScrollReveal>

        {/* 3. Editorial Expanding Accordion Ribbon (Desktop Hover / Mobile Clean Stack) */}
        <div className="space-y-5">
          <ScrollReveal direction="up" delay={200}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading tracking-tight">
                6-Stage Quality Control
              </h2>
              <span className="text-xs tabular-nums text-slate-500">
                Glide across stages 01 — 06
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={260}>
            {/* Desktop: Full-Width Expanding Shutter Strip (Zero-Reflow, Silky Smooth) */}
            <div className="hidden lg:flex h-[360px] rounded-2xl overflow-hidden border border-slate-300/80 shadow-xl bg-white">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={step.id}
                    onMouseEnter={() => setActiveIndex(idx)}
                    style={{
                      flexGrow: isActive ? 4.4 : 0.65,
                      flexShrink: 1,
                      flexBasis: '0%',
                      transition: 'flex-grow 580ms cubic-bezier(0.25, 1, 0.5, 1), background-color 360ms ease',
                      willChange: 'flex-grow',
                    }}
                    className={`relative min-w-0 overflow-hidden select-none border-r last:border-r-0 ${
                      isActive
                        ? 'bg-[#0B1322] border-slate-800 text-white'
                        : 'bg-slate-50 hover:bg-slate-100/90 border-slate-200 text-slate-900'
                    }`}
                  >
                    {/* Top Crimson Razor Line on Active Shutter */}
                    <div
                      className={`absolute top-0 left-0 right-0 h-[3px] bg-red-600 transition-opacity duration-400 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Collapsed Vertical Slat Label */}
                    <div
                      className={`absolute inset-0 flex flex-col items-center justify-between py-7 transition-opacity ${
                        isActive
                          ? 'opacity-0 duration-150 pointer-events-none'
                          : 'opacity-100 duration-300 delay-150'
                      }`}
                    >
                      <span className="font-mono text-sm font-black text-slate-600">
                        0{step.id}
                      </span>
                      <span
                        className="text-[11px] font-heading font-bold text-slate-800 whitespace-nowrap tracking-wide"
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                      >
                        {step.title}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                    </div>

                    {/* Expanded Editorial Panel (Fixed Inner Width = Zero Text Reflow) */}
                    <div
                      className={`absolute inset-y-0 left-0 w-[470px] xl:w-[540px] p-10 flex flex-col justify-between transition-all ${
                        isActive
                          ? 'opacity-100 translate-x-0 duration-400 delay-100 ease-out'
                          : 'opacity-0 -translate-x-3 duration-150 pointer-events-none'
                      }`}
                      style={{ willChange: 'transform, opacity' }}
                    >
                      {/* Oversized Sculptural Numeral */}
                      <span className="pointer-events-none absolute -top-6 right-6 font-heading font-black text-[180px] leading-none text-white/[0.045] tracking-tighter">
                        0{step.id}
                      </span>

                      <div className="relative z-10 flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-red-500">
                          0{step.id}
                        </span>
                        <span className="w-10 h-px bg-red-500/80" />
                        <span className="tabular-nums text-[11px] text-slate-300">
                          Stage {step.id} of 6
                        </span>
                      </div>

                      <div className="relative z-10 space-y-3.5 pr-4">
                        <h3 className="text-3xl font-black text-white font-heading leading-[1.15] tracking-tight">
                          {step.title}
                        </h3>
                        <p className="text-sm text-slate-300 font-sans leading-relaxed">
                          {step.description}
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center gap-2.5 pt-4 border-t border-white/10">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="text-xs tabular-nums font-medium text-emerald-300">
                          {step.inspectionDetail}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile / Tablet: Clean Swiss Editorial Hairline List */}
            <div className="lg:hidden bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200 overflow-hidden shadow-sm">
              {PROCESS_STEPS.map((step) => (
                <div key={step.id} className="p-5 flex items-start gap-4">
                  <span className="font-mono text-lg font-black text-red-600 leading-none pt-0.5 shrink-0">
                    0{step.id}
                  </span>
                  <div className="space-y-1.5 min-w-0">
                    <h3 className="text-base font-bold text-slate-900 font-heading leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 flex items-start gap-1.5 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{step.inspectionDetail}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

      </div>
    </div>
  );
}
