/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, ShieldCheck, ArrowRight, Lock, MessageSquare, Home, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenQuoteModal?: (productName?: string) => void;
  cartCount?: number;
}

export default function Header({ activeTab, setActiveTab, onOpenQuoteModal, cartCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 30);

      // Always visible at the absolute top of the page
      if (currentScrollY <= 60) {
        setIsVisible(true);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling UP -> show header
        setIsVisible(true);
      } else {
        // Scrolling DOWN -> hide header unless mobile menu is open
        if (!mobileMenuOpen) {
          setIsVisible(false);
        }
      }
      lastScrollY = currentScrollY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (window.scrollY > 60) {
        if (e.clientY <= 90) {
          setIsVisible(true);
        } else if (!mobileMenuOpen) {
          // Hide again when cursor leaves top area
          setIsVisible(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mobileMenuOpen]);

  const navigations = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'quality', label: 'Quality' },
    { id: 'about', label: 'About Us' },
  ];

  const whatsappDirectUrl = `https://wa.me/917030727770?text=${encodeURIComponent(
    'Hello MD Autotech, I’m interested in your two-wheeler suspension range. Please share your product catalogue and pricing details.'
  )}`;

  return (
    <>
      {/* Invisible Top Hover Sensor Zone to trigger Header on mouseover near screen top */}
      <div
        onMouseEnter={() => setIsVisible(true)}
        className="fixed top-0 left-0 right-0 h-6 z-30 pointer-events-auto"
      />

      <header
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => {
          if (window.scrollY > 60 && !mobileMenuOpen) {
            setIsVisible(false);
          }
        }}
        className={`fixed top-3 sm:top-4 left-0 right-0 z-40 px-3 sm:px-6 transition-all duration-300 transform pointer-events-none ${
          isVisible ? 'translate-y-0 opacity-100' : '-translate-y-24 opacity-0'
        }`}
        id="app-header"
      >
        {/* FLOATING PILL NAVBAR */}
        <div
          className={`relative max-w-[1180px] mx-auto bg-white/95 backdrop-blur-md rounded-full px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-3 pointer-events-auto border border-slate-200/80 transition-shadow duration-300 ${
            isScrolled ? 'shadow-xl shadow-slate-950/12' : 'shadow-lg shadow-slate-950/10'
          }`}
        >

          {/* Left Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-800 hover:text-slate-900 hover:bg-slate-100 rounded-full z-10 shrink-0 transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo */}
          <div
            onClick={() => {
              setActiveTab('home');
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center justify-start flex-1 lg:flex-none cursor-pointer select-none group overflow-visible pl-1"
            id="brand-logo"
          >
            <img
              src="/logo-md-autotech.png"
              alt="MD AutoTech Automotive Suspension"
              className="h-12 sm:h-14 w-auto object-contain scale-110 sm:scale-[1.18] origin-left"
            />
          </div>

          {/* Centered Desktop Navigation Links (True Center) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8 lg:absolute lg:left-1/2 lg:-translate-x-1/2" id="desktop-navigation">
            {navigations.map((item) => {
              const isActive = activeTab === item.id;
              const href = item.id === 'home' ? '/' : `/${item.id}`;
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    setActiveTab(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`cursor-pointer px-1 py-1 text-sm xl:text-[15px] font-bold tracking-tight transition-colors border-b-2 ${
                    isActive
                      ? 'text-red-600 border-red-600'
                      : 'text-slate-800 hover:text-red-600 border-transparent'
                  }`}
                  id={`nav-${item.id}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Get Quotation Button (Desktop) & Mobile Icons */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Desktop Get Quotation Button */}
            <button
              onClick={() => {
                if (onOpenQuoteModal) onOpenQuoteModal();
                else setActiveTab('contact');
              }}
              className="hidden sm:flex cursor-pointer px-4 sm:px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm rounded-full shadow-sm transition-colors items-center gap-2"
              id="header-contact-cta"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-white" />
              <span>Get Quotation</span>
              {typeof cartCount === 'number' && cartCount > 0 && (
                <span className="bg-white text-red-600 text-[11px] font-mono font-bold px-1.5 py-0.2 rounded-full">
                  {cartCount}
                </span>
              )}
              <ArrowRight className="w-3.5 h-3.5 text-white" />
            </button>

            {/* Mobile Cart Button (shown if cart has items) */}
            {typeof cartCount === 'number' && cartCount > 0 && (
              <button
                onClick={() => {
                  if (onOpenQuoteModal) onOpenQuoteModal();
                }}
                className="sm:hidden p-2.5 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-md transition-all shrink-0 cursor-pointer border border-red-500 flex items-center justify-center relative active:scale-95"
                aria-label="View Quote Cart"
                title="View Quote Cart"
              >
                <ShoppingCart className="w-4 h-4 text-white" />
                <span className="absolute -top-1 -right-1 bg-slate-950 text-white font-mono font-bold text-[11px] w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              </button>
            )}

            {/* Mobile Home Icon Button */}
            <button
              onClick={() => {
                setActiveTab('home');
                setMobileMenuOpen(false);
                window.scrollTo(0, 0);
                document.documentElement.scrollTop = 0;
                document.body.scrollTop = 0;
              }}
              className="lg:hidden p-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-md hover:shadow-lg transition-all shrink-0 z-10 cursor-pointer border border-slate-700 flex items-center justify-center transform active:scale-95"
              aria-label="Home"
              title="Home"
            >
              <Home className="w-5 h-5 text-white stroke-[2.5]" />
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-w-[1180px] mx-auto mt-2 bg-white/98 backdrop-blur-md border border-slate-200 rounded-2xl px-4 pt-3 pb-4 space-y-3 shadow-xl pointer-events-auto">
            <div className="flex flex-col space-y-1 tabular-nums">
              {navigations.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-3 py-2.5 text-lg font-black ${
                    activeTab === item.id ? 'bg-slate-100 text-red-600' : 'text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  if (onOpenQuoteModal) onOpenQuoteModal();
                  else setActiveTab('contact');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-extrabold text-xs tracking-wider text-center rounded-full shadow-md transition-all flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4 text-white" />
                <span>Get Quotation</span>
                {typeof cartCount === 'number' && cartCount > 0 && (
                  <span className="bg-white text-red-600 font-mono font-black text-xs px-2 py-0.5 rounded-full shadow-xs">
                    {cartCount} {cartCount === 1 ? 'item' : 'items'}
                  </span>
                )}
              </button>
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs tracking-wider text-center flex items-center justify-center gap-2 rounded-full shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                Let&apos;s Talk! (WhatsApp)
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
