/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, Factory, Users, ShieldCheck, ArrowRight, Building } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function AboutUs() {
  const timeline = [
    {
      year: '1979',
      shortYear: "'79",
      title: 'Foundation',
      description: 'Enterprise established by Mr. K J Patil, a Mechanical Engineer focused on precision automotive component manufacturing.',
    },
    {
      year: '1995',
      shortYear: "'95",
      title: 'Industrial Expansion',
      description: 'Expanded production to heavy-duty suspension dampers and specialized fluor-elastomer fluid seal components.',
    },
    {
      year: '2010',
      shortYear: "'10",
      title: 'Automated Infrastructure',
      description: 'Commissioned CNC spring coiling formers and computerized hydraulic dynamometer testing rigs.',
    },
    {
      year: 'Present',
      shortYear: "'26",
      title: 'Modern B2B Supply Network',
      description: 'Operating across western India facilities serving spare-parts dealers, distributors, and aftermarket automotive trade.',
    },
  ];

  return (
    <div className="w-full space-y-10 pt-5 sm:pt-7 pb-8 px-4 sm:px-8 max-w-[1440px] mx-auto relative" id="about-us-view">
      <div className="relative z-10 space-y-10">
        
        {/* Page Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="border-b border-slate-200 pb-3">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              Precision Manufacturing Heritage
            </h1>
          </div>
        </ScrollReveal>

        {/* Origin Story Cards Grid — Equal Height, Cohesive Editorial Polish */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          <div className="lg:col-span-7 flex">
            <ScrollReveal direction="up" delay={120} className="w-full h-full">
              <div className="relative bg-gradient-to-br from-[#0B1322] via-[#111C2E] to-[#0B1322] border border-[#263448] hover:border-red-500/40 text-white p-7 sm:p-9 rounded-2xl shadow-xl transition-colors duration-300 flex flex-col justify-between gap-7 overflow-hidden h-full">
                {/* Top Crimson Accent Line & Ambient Glow */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-red-600 via-red-500/50 to-transparent" />
                <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-red-600/10 blur-3xl" />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-px bg-red-500" />
                    <span className="text-xs tabular-nums font-bold text-red-400 tracking-wide">
                      Our Origin Story
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white font-heading leading-tight">
                    Founded on Mechanical Engineering Excellence
                  </h2>

                  <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    <strong className="text-white">MD AutoTech</strong> was established under an industrial group founded by a Mechanical Engineer with a commitment to localized precision manufacturing.
                  </p>

                  <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    From early production beginnings, the company has systematically grown its manufacturing capabilities across Western India. Today, our technical operations encompass dedicated machining, spring forming, robotic welding, and dynamic shock absorber testing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-5 border-t border-white/10 relative z-10">
                  <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl">
                    <span className="text-slate-400 block text-[11px] tabular-nums font-semibold">Core Philosophy</span>
                    <span className="text-white font-bold text-xs sm:text-[13px] block mt-1 font-heading">Experience. Execution. Excellence.</span>
                  </div>
                  <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl">
                    <span className="text-slate-400 block text-[11px] tabular-nums font-semibold">Quality Framework</span>
                    <span className="text-red-400 font-bold text-xs sm:text-[13px] block mt-1 tabular-nums">ISO 9001:2015 &amp; IATF 16949</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5 flex">
            <ScrollReveal direction="up" delay={240} className="w-full h-full">
              <div className="relative bg-gradient-to-br from-[#0B1322] via-[#111C2E] to-[#0B1322] border border-[#263448] hover:border-red-500/40 text-white p-7 sm:p-9 rounded-2xl shadow-xl transition-colors duration-300 flex flex-col justify-between gap-7 overflow-hidden h-full">
                {/* Top Accent Line & Ambient Glow */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-red-600 via-red-500/50 to-transparent" />
                <div className="pointer-events-none absolute -bottom-20 -right-20 w-56 h-56 rounded-full bg-red-600/10 blur-3xl" />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-px bg-red-500" />
                    <span className="text-xs tabular-nums font-bold text-red-400 tracking-wide">
                      Corporate Values
                    </span>
                  </div>
                  <blockquote className="text-xl sm:text-2xl font-black text-white font-heading leading-snug">
                    &ldquo;Reliable products built on verified engineering standards.&rdquo;
                  </blockquote>
                  <p className="text-slate-300 text-sm leading-relaxed font-sans">
                    Our engineering focus prioritizes structural durability, multi-lip fluid sealing, and consistent damping performance under heavy payload road conditions.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3.5 pt-5 border-t border-white/10 relative z-10">
                  <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl">
                    <span className="text-slate-400 block text-[11px] tabular-nums font-semibold">Core Focus</span>
                    <span className="text-red-400 font-bold text-xs sm:text-[13px] block mt-1 font-heading">Two-Wheeler Suspension</span>
                  </div>
                  <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl">
                    <span className="text-slate-400 block text-[11px] tabular-nums font-semibold">Facilities</span>
                    <span className="text-white font-bold text-xs sm:text-[13px] block mt-1 font-heading">Nasik Core Plant &amp; Pune</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>

        {/* Connected Interactive Industrial Timeline */}
        <div className="space-y-8 pt-6">
          <ScrollReveal direction="up" delay={100}>
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs tabular-nums font-bold text-red-600 tracking-widest block mb-1">
                Evolution &amp; Historical Progression
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
                Industrial Development Milestones
              </h2>
            </div>
          </ScrollReveal>

          {/* Timeline Container with Horizontal Connecting Bar */}
          <div className="relative">
            {/* Horizontal Connecting Progress Line (Visible on Desktop lg+) */}
            <div className="hidden lg:block absolute top-5 left-10 right-10 h-1 bg-slate-300 rounded-full z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
              {timeline.map((item, idx) => (
                <ScrollReveal key={idx} direction="up" delay={idx * 180}>
                  <div className="flex flex-col space-y-4 group h-full">
                    {/* Timeline Circular Pulsing Node */}
                    <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                      <div className="w-10 h-10 rounded-full bg-slate-950 border-4 border-white shadow-md text-white tabular-nums font-black text-xs flex items-center justify-center shrink-0 group-hover:scale-115 group-hover:bg-red-600 transition-all duration-300 z-10">
                        0{idx + 1}
                      </div>
                    </div>

                    {/* Creative Milestone Card */}
                    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-slate-800 text-white rounded-2xl p-6 sm:p-7 space-y-3 hover:border-red-500 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 relative overflow-hidden flex-1 flex flex-col justify-between h-full">
                      {/* Big Soft Gray Watermark Short Year Typography */}
                      <div className="absolute -top-3 -right-2 font-heading font-black text-7xl sm:text-8xl text-slate-400/40 group-hover:text-red-500/30 transition-colors select-none pointer-events-none tracking-tighter leading-none">
                        {item.shortYear}
                      </div>

                      <div className="space-y-2 relative z-10">
                        <div className="text-2xl sm:text-3xl font-black text-red-500 font-mono tracking-tight">
                          {item.year}
                        </div>
                        <h3 className="text-sm sm:text-base font-black text-white font-heading group-hover:text-red-400 transition-colors leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans pt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
