/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Search, Filter, ArrowRight, CheckCircle2, ChevronRight, Download, X, MessageSquare, Shield, ShoppingCart, Minus, Plus } from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product, CartItem } from '../types';
import ScrollReveal from './ScrollReveal';

interface ProductCatalogProps {
  onOpenQuoteModal: (productName?: string) => void;
  targetProductId?: string | null;
  onAddToCart?: (productId: string, quantity?: number) => void;
  onSetCartQuantity?: (productId: string, quantity: number) => void;
  cartItems?: CartItem[];
}

export default function ProductCatalog({ onOpenQuoteModal, onAddToCart, onSetCartQuantity, cartItems }: ProductCatalogProps) {
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const markImageLoaded = (id: string) => {
    setLoadedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const openPreview = (prod: Product) => {
    setPreviewProduct(prod);
  };

  const previewCartItem = previewProduct
    ? cartItems?.find((item) => item.productId === previewProduct.id)
    : undefined;
  const previewQty = previewCartItem ? previewCartItem.quantity : 0;
  
  const brands = ['All', 'Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha'];

  // Filter products
  const filteredProducts = PRODUCTS.filter((p) => {
    if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchPart = p.partNo.toLowerCase().includes(q);
      const matchName = p.name.toLowerCase().includes(q);
      const matchModel = p.vehicleModel.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      return matchPart || matchName || matchModel || matchBrand;
    }
    return true;
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewProduct) setPreviewProduct(null);
        else if (mobileFilterOpen) setMobileFilterOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileFilterOpen, previewProduct]);

  return (
    <div className="w-full space-y-4 sm:space-y-6 pt-5 sm:pt-7 pb-6 px-2 sm:px-6 lg:px-8 max-w-[1440px] mx-auto relative" id="products-catalog-view">
      <div className="relative z-10 space-y-4 sm:space-y-8">
        
        {/* 1. Page Header */}
        <ScrollReveal direction="up" delay={0}>
          <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading">
              Suspension Products &amp; Applications
            </h1>
            <a
              href="/MD-AutoTech-Brochure.pdf"
              download="MD-AutoTech-Brochure.pdf"
              className="cursor-pointer self-start sm:self-auto px-3.5 py-2 bg-white hover:bg-slate-900 text-slate-800 hover:text-white border border-slate-300 hover:border-slate-900 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-2xs shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Brochure (PDF)</span>
            </a>
          </div>
        </ScrollReveal>

        {/* 2. Main B2B Catalogue Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-start">
          
          {/* Left Filter Sidebar (Hidden on Mobile, Visible on Desktop lg+) */}
          <ScrollReveal direction="up" delay={100} className="hidden lg:block lg:col-span-3">
            <aside className="bg-white border border-slate-200/90 p-5 rounded-2xl space-y-6 shadow-xs">
              
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-red-600" />
                  Catalogue Filters
                </span>
                {(selectedBrand !== 'All' || searchQuery) && (
                  <button
                    onClick={() => {
                      setSelectedBrand('All');
                      setSearchQuery('');
                    }}
                    className="text-[11px] text-slate-600 hover:text-slate-900 underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Vehicle Brand Filter */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Vehicle Brand
                </label>
                <div className="space-y-1">
                  {brands.map((b) => (
                    <button
                      key={b}
                      onClick={() => setSelectedBrand(b)}
                      className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer flex items-center justify-between ${
                        selectedBrand === b
                          ? 'bg-slate-900 text-white font-bold'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{b}</span>
                      {selectedBrand === b && <ChevronRight className="w-3 h-3 text-red-500" />}
                    </button>
                  ))}
                </div>
              </div>

            </aside>
          </ScrollReveal>

          {/* Right Products Results Area */}
          <main className="lg:col-span-9 space-y-3 sm:space-y-4">
            
            {/* Search & Results Summary Bar */}
            <ScrollReveal direction="up" delay={140}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white border border-slate-200/90 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl text-xs shadow-xs">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by part number (e.g. MD2031), model, or brand..."
                    className="w-full pl-9 pr-8 py-2 bg-slate-50 focus:bg-white border border-slate-200 focus:border-slate-400 rounded-lg text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-500 hover:text-slate-900"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 px-1 tabular-nums">
                  <span className="text-slate-800 font-bold">
                    {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                  </span>
                  <span className="text-slate-500 hidden md:inline">
                    Brand: <strong className="text-slate-900">{selectedBrand}</strong>
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <ScrollReveal direction="up" delay={180}>
                <div className="bg-white border border-slate-200 p-12 text-center rounded-2xl space-y-3">
                  <p className="text-slate-600 text-sm font-sans">No suspension parts matched your filter criteria.</p>
                  <button
                    onClick={() => {
                      setSelectedBrand('All');
                      setSearchQuery('');
                    }}
                    className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-full cursor-pointer hover:bg-slate-800 transition-all"
                  >
                    Clear All Filters
                  </button>
                </div>
              </ScrollReveal>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
                {filteredProducts.map((prod, idx) => (
                  <ScrollReveal
                    key={prod.id}
                    direction="up"
                    delay={Math.min((idx % 3) * 80, 240)}
                    className="h-full"
                  >
                    <div
                      className="bg-white border border-slate-200 rounded-xl sm:rounded-2xl p-2 sm:p-4 lg:p-5 hover:border-slate-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between group relative overflow-hidden h-full shadow-xs"
                    >
                    <div>
                      {/* Image Viewport Container: Click to view details */}
                      <div
                        onClick={() => openPreview(prod)}
                        className="aspect-[934/1250] sm:aspect-[934/1400] w-full bg-slate-50 border border-slate-200/90 rounded-lg sm:rounded-2xl mb-1.5 sm:mb-3 flex items-center justify-center relative overflow-hidden shadow-inner cursor-pointer"
                      >
                        {!loadedImages[prod.id] && (
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-slate-200/75 animate-pulse"
                          />
                        )}
                        <img
                          src={prod.imageUrl}
                          alt={prod.name}
                          onLoad={() => markImageLoaded(prod.id)}
                          onError={() => markImageLoaded(prod.id)}
                          className={`w-full h-full object-contain scale-120 sm:scale-105 group-hover:scale-125 sm:group-hover:scale-110 transition-all duration-300 drop-shadow-sm ${
                            loadedImages[prod.id] ? 'opacity-100' : 'opacity-0'
                          }`}
                          loading="lazy"
                        />
                        <span
                          onClick={(e) => e.stopPropagation()}
                          className="select-text cursor-text absolute top-1.5 left-1.5 sm:top-3 sm:left-3 px-1.5 py-0.5 sm:px-2.5 sm:py-1 bg-slate-900/90 backdrop-blur-xs text-white font-mono font-bold text-[11px] sm:text-xs rounded sm:rounded-full shadow-sm"
                        >
                          {prod.partNo}
                        </span>
                      </div>

                      {/* Metadata */}
                      <div className="space-y-0.5 sm:space-y-1.5 px-0.5">
                        <div className="flex items-center justify-between text-[11px] sm:text-xs font-sans">
                          <span className="font-extrabold text-red-600 tracking-wide truncate">{prod.brand}</span>
                          <span className="text-slate-400 tabular-nums text-[11px] sm:text-[11px] tracking-wider">{prod.applicationType}</span>
                        </div>

                        <h3
                          onClick={() => openPreview(prod)}
                          className="cursor-pointer text-[11px] sm:text-base lg:text-lg font-black text-slate-900 hover:text-red-600 transition-colors line-clamp-1 font-heading"
                        >
                          {prod.name}
                        </h3>
                      </div>
                    </div>

                    {/* Component Name & Small Add to Cart Button */}
                    <div className="pt-1.5 sm:pt-2 mt-1.5 sm:mt-2 border-t border-slate-100 px-0.5 flex items-center justify-between gap-1.5">
                      <p className="text-[11px] sm:text-xs text-slate-500 font-sans font-medium truncate">
                        {prod.category}
                      </p>
                      {onAddToCart && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart(prod.id);
                          }}
                          className={`cursor-pointer px-2 sm:px-2.5 py-1 text-[11px] sm:text-xs tabular-nums font-bold rounded-md border transition-all flex items-center gap-1 shrink-0 ${
                            cartItems?.some((item) => item.productId === prod.id)
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-300 hover:bg-emerald-100'
                              : 'bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border-red-200 hover:border-red-600 shadow-2xs active:scale-95'
                          }`}
                          title={
                            cartItems?.some((item) => item.productId === prod.id)
                              ? `${cartItems.find((item) => item.productId === prod.id)?.quantity} units in quote cart (Click to add +50)`
                              : 'Add 50 units to Quote Cart'
                          }
                        >
                          <ShoppingCart className="w-3 h-3" />
                          <span>
                            {cartItems?.some((item) => item.productId === prod.id)
                              ? `${cartItems.find((item) => item.productId === prod.id)?.quantity} in Cart`
                              : '+ Cart'}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                  </ScrollReveal>
                ))}
              </div>
            )}

          </main>
        </div>

        {/* 3. Mobile Floating Sticky Filter Button (Icon Only) */}
        <div className="fixed bottom-6 right-6 z-40 lg:hidden pointer-events-auto">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="cursor-pointer w-14 h-14 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-2xl border border-slate-700 flex items-center justify-center backdrop-blur-md transform hover:scale-110 active:scale-95 transition-all group"
            aria-label="Filter Catalogue"
          >
            <Filter className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
          </button>
        </div>

        {/* 4. Mobile Bottom Filter Drawer */}
        {mobileFilterOpen && createPortal(
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-sm flex items-end justify-center lg:hidden cursor-pointer"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white border-t border-slate-200 w-full max-h-[85vh] overflow-y-auto rounded-t-3xl p-6 space-y-5 shadow-2xl relative cursor-default"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-sm tabular-nums font-black text-slate-900 tracking-wider flex items-center gap-2">
                  <Filter className="w-4 h-4 text-red-600" />
                  FILTER CATALOGUE
                </span>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center tabular-nums font-bold cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Vehicle Brand Pills */}
              <div className="space-y-1.5">
                <label className="block text-xs tabular-nums font-bold tracking-wider text-slate-700">
                  VEHICLE BRAND
                </label>
                <div className="flex flex-wrap gap-2">
                  {brands.map((b) => (
                    <button
                      key={b}
                      onClick={() => {
                        setSelectedBrand(b);
                        setMobileFilterOpen(false);
                      }}
                      className={`px-3.5 py-2.5 text-xs tabular-nums font-bold rounded-xl border transition-all cursor-pointer ${
                        selectedBrand === b
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-300'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Apply CTA */}
              <div className="pt-3 border-t border-slate-200 flex gap-3">
                <button
                  onClick={() => {
                    setSelectedBrand('All');
                    setSearchQuery('');
                    setMobileFilterOpen(false);
                  }}
                  className="px-4 py-3 border border-slate-300 text-slate-700 tabular-nums font-bold text-xs rounded-full cursor-pointer"
                >
                  RESET
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white tabular-nums font-bold text-xs tracking-wider rounded-full shadow-md cursor-pointer"
                >
                  SHOW {filteredProducts.length} RESULTS
                </button>
              </div>

            </div>
          </div>,
          document.body
        )}

        {/* 5. Product Quick-View Modal */}
        {previewProduct && createPortal(
          <div
            onClick={() => setPreviewProduct(null)}
            className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={previewProduct.name}
              onClick={(e) => e.stopPropagation()}
              className="bg-white border border-slate-200 max-w-3xl w-full rounded-2xl shadow-2xl relative max-h-[90vh] overflow-y-auto overflow-x-hidden"
            >
              <button
                type="button"
                onClick={() => setPreviewProduct(null)}
                aria-label="Close details"
                className="cursor-pointer absolute top-4 right-4 z-10 w-8 h-8 rounded-lg bg-white/90 text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch gap-3.5 sm:gap-6 p-4 sm:p-6">
                <div className="sm:col-span-5 bg-white border border-slate-200 rounded-xl flex items-center justify-center h-72 sm:h-auto sm:min-h-[420px] p-1 sm:p-2 overflow-hidden">
                  <img
                    src={previewProduct.imageUrl}
                    alt={previewProduct.name}
                    className="h-full w-full sm:max-h-[460px] object-contain rounded-lg"
                  />
                </div>

                <div className="sm:col-span-7 flex flex-col justify-between gap-3.5 sm:gap-5">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="space-y-0.5 sm:space-y-1 pr-8">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-red-600">{previewProduct.brand}</span>
                        <span className="text-slate-300">·</span>
                        <span className="select-text text-xs font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded">
                          {previewProduct.partNo}
                        </span>
                      </div>
                      <h2 className="text-lg sm:text-2xl font-black text-slate-900 font-heading leading-tight">
                        {previewProduct.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600">{previewProduct.category} · {previewProduct.vehicleModel}</p>
                    </div>

                    <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 text-xs sm:text-sm">
                      {previewProduct.specs.slice(0, 4).map((spec) => (
                        <div key={spec.label} className="px-3 sm:px-3.5 py-2 sm:py-2.5 flex items-center justify-between gap-3">
                          <span className="text-slate-500">{spec.label}</span>
                          <span className="select-text font-semibold text-slate-900 text-right">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-row items-center gap-2 sm:gap-2.5">
                    {/* Live-Synced Quantity Stepper (Multiples of 50, synced instantly with cart & Wholesale Quote) */}
                    <div className="flex items-center justify-between bg-white border border-slate-300 rounded-lg overflow-hidden h-10 sm:h-11 shrink-0">
                      <button
                        type="button"
                        disabled={previewQty <= 0}
                        onClick={() => {
                          const next = Math.max(0, previewQty - 50);
                          if (onSetCartQuantity) {
                            onSetCartQuantity(previewProduct.id, next);
                          }
                        }}
                        className="w-9 sm:w-11 h-full text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center border-r border-slate-200 transition-colors"
                        aria-label="Decrease quantity by 50"
                        title={previewQty <= 0 ? 'Not in cart' : previewQty === 50 ? 'Remove from cart' : 'Decrease by 50'}
                      >
                        <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>

                      <span className="px-2 sm:px-3 min-w-[64px] sm:min-w-[82px] text-center text-xs sm:text-sm font-bold text-slate-900 tabular-nums">
                        {previewQty} <span className="text-slate-500 font-normal text-[11px] sm:text-xs">pcs</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          const next = previewQty + 50;
                          if (onSetCartQuantity) {
                            onSetCartQuantity(previewProduct.id, next);
                          } else if (onAddToCart) {
                            onAddToCart(previewProduct.id, 50);
                          }
                        }}
                        className="w-9 sm:w-11 h-full text-slate-700 hover:bg-slate-100 cursor-pointer flex items-center justify-center border-l border-slate-200 transition-colors"
                        aria-label="Increase quantity by 50"
                        title="Add 50 pcs"
                      >
                        <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (previewQty === 0) {
                          if (onSetCartQuantity) {
                            onSetCartQuantity(previewProduct.id, 50);
                          } else if (onAddToCart) {
                            onAddToCart(previewProduct.id, 50);
                          }
                        } else {
                          setPreviewProduct(null);
                          onOpenQuoteModal(previewProduct.name);
                        }
                      }}
                      className={`flex-1 cursor-pointer h-10 sm:h-11 px-3 sm:px-4 font-semibold text-xs sm:text-sm rounded-lg transition-colors flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap ${
                        previewQty > 0
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-red-600 hover:bg-red-700 text-white'
                      }`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      {previewQty > 0 ? (
                        <>
                          <span className="sm:hidden">Open Quote</span>
                          <span className="hidden sm:inline">Open Wholesale Quote</span>
                        </>
                      ) : (
                        <>
                          <span className="sm:hidden">Add 50</span>
                          <span className="hidden sm:inline">Add 50 pcs to quote</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      </div>
    </div>
  );
}
