/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { createPortal } from 'react-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroVideoBanner from './components/HeroVideoBanner';
import SuspensionOverview from './components/SuspensionOverview';
import BrandLogoMarquee from './components/BrandLogoMarquee';
import CorporateVisionMission from './components/CorporateVisionMission';
import FindYourPart from './components/FindYourPart';
import B2BPartnersSection from './components/B2BPartnersSection';
import QuoteBuilder from './components/QuoteBuilder';
import ErrorBoundary from './components/ErrorBoundary';
import { ProductsSkeleton, QualitySkeleton, AboutSkeleton } from './components/PageSkeleton';
import { PRODUCTS } from './data';
import { Product, CartItem } from './types';
import { X, CheckCircle2 } from 'lucide-react';

const ProductCatalog = lazy(() => import('./components/ProductCatalog'));
const QualityAssurance = lazy(() => import('./components/QualityAssurance'));
const AboutUs = lazy(() => import('./components/AboutUs'));

const CART_STORAGE_KEY = 'md_autotech_cart_v2';
const LEGACY_CART_STORAGE_KEY = 'md_autotech_cart_v1';

const VALID_TABS = new Set(['home', 'products', 'quality', 'about']);

function getTabFromLocation(): string {
  if (typeof window === 'undefined') return 'home';
  const pathTab = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_TABS.has(pathTab)) return pathTab;
  const hashTab = window.location.hash.replace(/^#/, '').toLowerCase();
  if (VALID_TABS.has(hashTab)) return hashTab;
  return 'home';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>(() => getTabFromLocation());
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteModalProduct, setQuoteModalProduct] = useState<string>('');
  const [quoteModalBusinessType, setQuoteModalBusinessType] = useState<string>('Dealer');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // User cache: Cart initialized from localStorage (empty by default)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      // Clear legacy cached cart that previously auto-added a default product
      localStorage.removeItem(LEGACY_CART_STORAGE_KEY);
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load cart from cache', e);
    }
    return [];
  });

  // Sync cart to user cache (localStorage)
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to cache', e);
    }
  }, [cartItems]);

  // Update browser tab title per page
  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'MD AutoTech | Two-Wheeler Suspension Manufacturer',
      products: 'Products | MD AutoTech',
      quality: 'Quality | MD AutoTech',
      about: 'About Us | MD AutoTech',
    };
    document.title = titles[activeTab] || titles.home;
  }, [activeTab]);

  // Anti-scroll: Prevent body background scrolling when quotation popup is open
  useEffect(() => {
    if (quoteModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [quoteModalOpen]);

  // Handle browser back/forward navigation with real URL paths
  useEffect(() => {
    const initialTab = getTabFromLocation();
    const initialPath = initialTab === 'home' ? '/' : `/${initialTab}`;
    if (window.location.pathname !== initialPath || window.location.hash) {
      window.history.replaceState({ tab: initialTab }, '', initialPath);
    }

    const handlePopState = (e: PopStateEvent) => {
      if (quoteModalOpen) {
        setQuoteModalOpen(false);
        return;
      }

      const nextTab = e.state?.tab && VALID_TABS.has(e.state.tab) ? e.state.tab : getTabFromLocation();
      setActiveTab(nextTab);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quoteModalOpen) {
        setQuoteModalOpen(false);
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [quoteModalOpen]);

  const handleTabChange = (tab: string) => {
    const targetTab = VALID_TABS.has(tab) ? tab : 'home';
    const targetPath = targetTab === 'home' ? '/' : `/${targetTab}`;
    if (targetTab !== activeTab || window.location.pathname !== targetPath) {
      window.history.pushState({ tab: targetTab }, '', targetPath);
      setActiveTab(targetTab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (productId: string, quantity = 50) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((it) => it.productId === productId);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { productId, quantity }];
    });

    const prod = PRODUCTS.find((p) => p.id === productId);
    setToastMessage(`Added ${quantity} pcs${prod ? ` · ${prod.partNo}` : ''} to quote cart`);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2400);
  };

  const handleSetCartQuantity = (productId: string, quantity: number) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((it) => it.productId !== productId));
      setToastMessage(`Removed${prod ? ` ${prod.partNo}` : ''} from quote cart`);
    } else {
      setCartItems((prev) => {
        const idx = prev.findIndex((it) => it.productId === productId);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity };
          return updated;
        }
        return [...prev, { productId, quantity }];
      });
      setToastMessage(`Updated${prod ? ` ${prod.partNo}` : ''} to ${quantity} pcs`);
    }
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2400);
  };

  const handleClearCart = () => {
    setCartItems([]);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch (e) {}
  };

  const handleOpenQuoteModal = (productName?: string, businessType?: string) => {
    if (productName) {
      setQuoteModalProduct(productName);
    } else {
      setQuoteModalProduct('');
    }
    if (businessType) setQuoteModalBusinessType(businessType);
    else setQuoteModalBusinessType('Dealer');
    setQuoteModalOpen(true);
  };

  const handleSelectProductFromFitment = (product: Product) => {
    handleTabChange('products');
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 font-sans flex flex-col justify-between selection:bg-red-600 selection:text-white" id="mdautotech-portal">
      
      {/* 1. Global Navigation Header with Cart Badge */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        cartCount={cartItems.length}
      />

      {/* 2. Main Content Container */}
      <main className="flex-grow w-full">
        <ErrorBoundary>
        
        {/* TAB 1: HOME (B2B Landing & Manufacturer Portfolio) */}
        {activeTab === 'home' && (
          <div className="space-y-0 w-full" id="home-tab">
            {/* Hero Section */}
            <HeroVideoBanner
              setActiveTab={handleTabChange}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
            />

            {/* Featured Product Range Homepage Preview */}
            <FindYourPart
              setActiveTab={handleTabChange}
              onSelectProduct={handleSelectProductFromFitment}
              onOpenQuoteModal={(prodName) => handleOpenQuoteModal(prodName)}
            />

            {/* Exploded Suspension Technical Architecture & Overview */}
            <SuspensionOverview
              setActiveTab={handleTabChange}
              onOpenQuoteModal={() => handleOpenQuoteModal()}
            />

            {/* B2B Target Audience & Trade Section */}
            <B2BPartnersSection
              setActiveTab={handleTabChange}
              onOpenQuoteModal={(bType) => handleOpenQuoteModal(undefined, bType)}
            />

            {/* Corporate Vision & Mission Section */}
            <CorporateVisionMission />

            {/* Brand Logos Infinite Sliding Marquee */}
            <BrandLogoMarquee />
          </div>
        )}

        {/* TAB 2: PRODUCTS CATALOGUE */}
        {activeTab === 'products' && (
          <div className="max-w-[1440px] mx-auto px-2 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8">
            <Suspense fallback={<ProductsSkeleton />}>
              <ProductCatalog
                onOpenQuoteModal={(prodName) => handleOpenQuoteModal(prodName)}
                onAddToCart={handleAddToCart}
                onSetCartQuantity={handleSetCartQuantity}
                cartItems={cartItems}
              />
            </Suspense>
          </div>
        )}

        {/* TAB 4: QUALITY ASSURANCE */}
        {activeTab === 'quality' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-8">
            <Suspense fallback={<QualitySkeleton />}>
              <QualityAssurance />
            </Suspense>
          </div>
        )}

        {/* TAB 5: MANUFACTURING CAPABILITIES (Hidden) */}

        {/* TAB 6: ABOUT US */}
        {activeTab === 'about' && (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-8">
            <Suspense fallback={<AboutSkeleton />}>
              <AboutUs />
            </Suspense>
          </div>
        )}

        </ErrorBoundary>
      </main>

      {/* Subtle Cart Feedback Toast */}
      {toastMessage && createPortal(
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[110] bg-slate-900 text-white px-4 py-2.5 rounded-full shadow-xl border border-slate-700 text-xs font-semibold flex items-center gap-2 pointer-events-none"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>,
        document.body
      )}

      {/* 3. Global Wholesale Quote Modal - Does NOT close on clicking empty space, only on close button or discard */}
      {quoteModalOpen && createPortal(
        <div
          className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 select-none cursor-default"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Wholesale Quote"
            className="bg-white border border-slate-200 max-w-2xl w-full rounded-2xl shadow-2xl relative cursor-default select-text max-h-[92vh] flex flex-col overflow-hidden"
          >
            {/* Pinned Header Bar (never overlaps scrollbar) */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-5 sm:px-6 py-3.5 border-b border-slate-200 bg-white">
              <div className="flex items-baseline gap-2.5 min-w-0">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight truncate">
                  Wholesale Quote
                </h2>
                {cartItems.length > 0 && (
                  <span className="text-xs font-medium text-slate-600 tabular-nums shrink-0">
                    {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} ·{' '}
                    <strong className="text-slate-900 font-semibold">
                      {cartItems.reduce((sum, item) => sum + item.quantity, 0)} pcs
                    </strong>
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setQuoteModalOpen(false)}
                className="shrink-0 cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 text-xs font-semibold transition-colors"
                aria-label="Close modal"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close</span>
              </button>
            </div>

            <div className="overflow-y-auto flex-1 overscroll-contain [-webkit-overflow-scrolling:touch] px-5 sm:px-6 py-4">
              <QuoteBuilder
                cartItems={cartItems}
                onUpdateCart={setCartItems}
                onClearCart={handleClearCart}
                onCloseModal={() => setQuoteModalOpen(false)}
              />
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* 4. Footer Component */}
      <Footer
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
      />
    </div>
  );
}
