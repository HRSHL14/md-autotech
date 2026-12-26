/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import ScrollReveal from './ScrollReveal';

interface FindYourPartProps {
  setActiveTab?: (tab: string) => void;
  onSelectProduct?: (product: Product) => void;
  onOpenQuoteModal?: (productName: string) => void;
}

export default function FindYourPart({ setActiveTab, onSelectProduct }: FindYourPartProps) {
  // 4 Featured products covering major OEM brands
  const featuredProducts = [
    {
      id: 'md2031',
      brand: 'HERO',
      name: 'HR PASSION PLATED',
      partNo: 'MD2031',
      category: 'Rear Shock Absorber',
      vehicleModel: 'HERO PASSION',
      imageUrl: '/md-auto-images/md2031-hr-passion-plated.webp',
    },
    {
      id: 'md1002',
      brand: 'HONDA',
      name: 'HONDA SHINE RED',
      partNo: 'MD1002',
      category: 'Rear Shock Absorber',
      vehicleModel: 'HONDA SHINE',
      imageUrl: '/md-auto-images/md1002-honda-shine-red.webp',
    },
    {
      id: 'md3004',
      brand: 'BAJAJ',
      name: 'BAJAJ COMFORTEC',
      partNo: 'MD3004',
      category: 'Rear Shock Absorber',
      vehicleModel: 'BAJAJ PLATINA / COMFORTEC',
      imageUrl: '/md-auto-images/md3004-bajaj-comfortec.webp',
    },
    {
      id: 'md4003',
      brand: 'TVS',
      name: 'TVS STAR CITY+ RED',
      partNo: 'MD4003',
      category: 'Rear Shock Absorber',
      vehicleModel: 'TVS STAR CITY+',
      imageUrl: '/md-auto-images/md4003-tvs-star-city-plus.webp',
    },
  ];

  const handleProductClick = (partNo: string, id: string) => {
    const matched = PRODUCTS.find((p) => p.id === id || p.partNo.toLowerCase() === partNo.toLowerCase());
    if (matched && onSelectProduct) {
      onSelectProduct(matched);
    } else if (setActiveTab) {
      setActiveTab('products');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Pure DOM 3D tilt + specular glare (zero React re-renders, 60fps)
  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 640) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 14;

    card.style.transition = 'transform 80ms ease-out, box-shadow 250ms ease, border-color 250ms ease';
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`;
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transition = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease, border-color 300ms ease';
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <section className="w-full bg-[#F8FAFC] border-b border-slate-200 min-h-[100svh] py-12 sm:py-16 flex flex-col justify-center relative" id="featured-products-preview">
      {/* Rich Automotive Micro-Dot Grid & Technical Grid Texture */}
      <div className="absolute inset-0 opacity-25 pointer-events-none bg-[radial-gradient(#94a3b8_1.2px,transparent_1.2px)] [background-size:24px_24px]" />
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-4 sm:space-y-6 relative z-10 w-full my-auto">
        
        {/* Section Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="text-center max-w-4xl mx-auto space-y-1.5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-slate-900 uppercase font-heading tracking-tight leading-tight sm:whitespace-nowrap">
              Explore Our <span className="text-red-600">Suspension Solutions</span>
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-sans leading-relaxed">
              A selection of MD AutoTech suspension products developed for popular two-wheeler applications.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Featured Automotive Catalogue Cards Grid with 3D Hover Tilt */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 max-w-6xl mx-auto justify-center">
          {featuredProducts.map((prod, idx) => (
            <ScrollReveal key={idx} direction="up" delay={100 + idx * 100} className="w-full flex justify-center">
              <div
                onClick={() => handleProductClick(prod.partNo, prod.id)}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
                className="bg-white border border-slate-200 rounded-2xl sm:rounded-2xl p-3 flex flex-col justify-between sm:hover:border-red-500 sm:hover:shadow-[0_24px_48px_-14px_rgba(15,23,42,0.25)] transition-shadow duration-300 cursor-pointer group space-y-2 relative overflow-hidden h-full w-full max-w-[210px] sm:max-w-[230px] lg:max-w-[245px] mx-auto shadow-xs"
              >
                {/* Top Technical Metadata */}
                <div
                  style={{ transform: 'translateZ(14px)' }}
                  className="flex items-center justify-between font-sans text-[11px] sm:text-xs pb-1.5 border-b border-slate-100 relative z-10"
                >
                  <span className="font-extrabold text-red-600 tracking-wide truncate">{prod.brand}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="w-1.5 h-2.5 bg-red-600 rounded-full" />
                    <span className="font-mono font-bold text-slate-900 tracking-wider text-[11px] sm:text-xs">{prod.partNo}</span>
                  </div>
                </div>

                {/* Dedicated Product Photography Visual Area: Exact 934x1400 aspect ratio */}
                <div
                  style={{ transform: 'translateZ(26px)' }}
                  className="aspect-[934/1400] w-full bg-slate-50 border border-slate-200/90 rounded-xl sm:rounded-2xl flex items-center justify-center relative overflow-hidden shadow-inner z-10"
                >
                  <img
                    src={prod.imageUrl}
                    alt={prod.name}
                    className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300 drop-shadow-md"
                    loading="lazy"
                  />
                </div>

                {/* Product Details */}
                <div
                  style={{ transform: 'translateZ(16px)' }}
                  className="pt-1.5 border-t border-slate-100 relative z-10"
                >
                  <div className="space-y-0.5 text-left min-w-0">
                    <h3 className="text-xs sm:text-sm font-black text-slate-900 uppercase font-heading tracking-tight sm:group-hover:text-red-600 transition-colors leading-tight truncate">
                      {prod.name}
                    </h3>
                    <p className="text-xs sm:text-xs text-slate-600 font-sans font-medium truncate">
                      {prod.category}
                    </p>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Common View Products Button - Visible directly */}
        <div className="text-center flex justify-center pt-2 sm:pt-4">
          <button
            onClick={() => {
              if (setActiveTab) setActiveTab('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer px-9 py-3.5 bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white tabular-nums font-extrabold text-sm tracking-wide rounded-full shadow-lg shadow-red-950/20 hover:shadow-xl transition-all transform hover:scale-[1.03] active:scale-[0.98] flex items-center gap-2.5 group border border-red-500/40"
          >
            <span>View More Products</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
}
