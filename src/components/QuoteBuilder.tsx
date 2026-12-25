/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../data';
import { CartItem } from '../types';
import {
  CheckCircle2,
  ArrowRight,
  Mail,
  Plus,
  Trash2,
  Minus,
  MessageSquare,
  Search,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react';

const CONTACT_STORAGE_KEY = 'md_autotech_contact_v1';
const QUOTE_HISTORY_KEY = 'md_autotech_rfq_history_v1';

interface SavedContact {
  customerName?: string;
  companyName?: string;
  phone?: string;
  email?: string;
  city?: string;
}

const loadSavedContact = (): SavedContact => {
  try {
    const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return {};
};

interface QuoteBuilderProps {
  cartItems?: CartItem[];
  onUpdateCart?: (items: CartItem[]) => void;
  onClearCart?: () => void;
  onCloseModal?: () => void;
  onSuccessSubmitted?: () => void;
}

export default function QuoteBuilder({
  cartItems,
  onUpdateCart,
  onClearCart,
  onCloseModal,
  onSuccessSubmitted,
}: QuoteBuilderProps) {
  // Always start from cartItems (empty by default)
  const [items, setItems] = useState<CartItem[]>(() => cartItems ?? []);

  const [savedContact] = useState<SavedContact>(() => loadSavedContact());

  const [customerName, setCustomerName] = useState(savedContact.customerName || '');
  const [companyName, setCompanyName] = useState(savedContact.companyName || '');
  const [phone, setPhone] = useState((savedContact.phone || '').replace(/\D/g, '').slice(0, 10));
  const [email, setEmail] = useState(savedContact.email || '');
  const [city, setCity] = useState(savedContact.city || '');
  const [message, setMessage] = useState('');

  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [showProductPicker, setShowProductPicker] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');

  const [submitted, setSubmitted] = useState(false);

  // Save contact details in localStorage so repeat dealers don't re-type
  useEffect(() => {
    try {
      const payload: SavedContact = {
        customerName,
        companyName,
        phone,
        email,
        city,
      };
      localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [customerName, companyName, phone, email, city]);

  // Sync if cartItems from App changes externally
  useEffect(() => {
    if (cartItems) {
      setItems(cartItems);
    }
  }, [cartItems]);

  const updateItemsAndCart = (newItems: CartItem[]) => {
    setItems(newItems);
    if (onUpdateCart) onUpdateCart(newItems);
  };

  const handleSelectProductToAdd = (productId: string) => {
    const existingIdx = items.findIndex((it) => it.productId === productId);
    if (existingIdx >= 0) {
      handleIncrementQty(existingIdx);
    } else {
      updateItemsAndCart([...items, { productId, quantity: 50 }]);
    }
    setShowProductPicker(false);
    setPickerSearch('');
  };

  const availableProductsToAdd = useMemo(() => {
    const addedIds = new Set(items.map((it) => it.productId));
    const q = pickerSearch.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (addedIds.has(p.id)) return false;
      if (!q) return true;
      return (
        p.partNo.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.vehicleModel.toLowerCase().includes(q)
      );
    });
  }, [items, pickerSearch]);

  const handleRemoveProduct = (index: number) => {
    updateItemsAndCart(items.filter((_, idx) => idx !== index));
  };

  const handleProductChange = (index: number, newProductId: string) => {
    updateItemsAndCart(
      items.map((it, idx) => (idx === index ? { ...it, productId: newProductId } : it))
    );
  };

  const handleIncrementQty = (index: number) => {
    updateItemsAndCart(
      items.map((it, idx) => (idx === index ? { ...it, quantity: it.quantity + 50 } : it))
    );
  };

  const handleDecrementQty = (index: number) => {
    updateItemsAndCart(
      items.map((it, idx) =>
        idx === index ? { ...it, quantity: Math.max(50, it.quantity - 50) } : it
      )
    );
  };

  const totalUnits = items.reduce((sum, it) => sum + it.quantity, 0);

  const handleDiscard = () => {
    if (onClearCart) onClearCart();
    setItems([]);
    setMessage('');
    setShowProductPicker(false);
    setPickerSearch('');
    setSubmitted(false);
    if (onCloseModal) onCloseModal();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!customerName || !phone) return;

    const record = {
      id: `RFQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customerName,
      companyName,
      phone,
      email,
      city,
      message,
      totalUnits,
      items: items.map((it) => {
        const prod = PRODUCTS.find((p) => p.id === it.productId);
        return {
          productId: it.productId,
          partNo: prod?.partNo || '',
          name: prod?.name || '',
          quantity: it.quantity,
        };
      }),
    };

    // Persist locally so submitted quote records are never lost
    try {
      const existing = JSON.parse(localStorage.getItem(QUOTE_HISTORY_KEY) || '[]');
      const next = Array.isArray(existing) ? [record, ...existing].slice(0, 20) : [record];
      localStorage.setItem(QUOTE_HISTORY_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }

    // Optional webhook/API endpoint (set VITE_QUOTE_WEBHOOK_URL in .env)
    const webhookUrl = import.meta.env?.VITE_QUOTE_WEBHOOK_URL as string | undefined;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      }).catch(() => {
        // User still has WhatsApp & Gmail buttons on confirmation screen
      });
    }

    setSubmitted(true);
    if (onSuccessSubmitted) onSuccessSubmitted();
  };

  const formatItemsListText = () => {
    return items
      .map((item, idx) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        return `${idx + 1}. ${prod ? `${prod.partNo} — ${prod.name} (${prod.brand})` : 'Product'} | Quantity: ${item.quantity} units`;
      })
      .join('\n');
  };

  // Opens Gmail directly via browser compose URL (no Outlook)
  const triggerGmailInvoice = () => {
    const itemsList = formatItemsListText();
    const subject = `RFQ Wholesale Proforma Invoice — ${items.length} Product${items.length > 1 ? 's' : ''} (${totalUnits} Units Total)`;
    const body = `Hello MD AutoTech Sales Desk,\n\nPlease email a formal Proforma Invoice and wholesale quotation for the following:\n\n${itemsList}\n\nTotal Order Volume: ${totalUnits} units (Multiples of 50)\nContact Person: ${customerName || 'N/A'}\nBusiness Name: ${companyName || 'N/A'}\nPhone / WhatsApp: ${phone || 'N/A'}\nEmail: ${email || 'N/A'}\nDelivery Location: ${city || 'N/A'}\nSpecial Requirements: ${message || 'N/A'}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=contact@mdautotech.com&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  // Opens WhatsApp directly with prefilled quotation message
  const triggerWhatsAppQuotation = () => {
    const itemsList = formatItemsListText();
    const text = `Hello MD AutoTech Sales Team, I would like to request a wholesale quotation for:
${itemsList}

- Total Quantity: ${totalUnits} units (Multiples of 50)
- Name: ${customerName || 'N/A'}
- Business Name: ${companyName || 'N/A'}
- Phone / WhatsApp: ${phone || 'N/A'}
- Email: ${email || 'N/A'}
- City / State: ${city || 'N/A'}
- Notes: ${message || 'N/A'}`;

    window.open(`https://wa.me/917030727770?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full bg-white select-text font-sans" id="quick-quote-form">
      {/* Header */}
      <div className="border-b border-slate-200 pb-3 mb-4 pr-10 flex items-baseline justify-between gap-3">
        <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
          Wholesale Quote
        </h2>
        {!submitted && items.length > 0 && (
          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {items.length} {items.length === 1 ? 'item' : 'items'} ·{' '}
            <strong className="text-slate-900 font-semibold">{totalUnits} pcs</strong>
          </span>
        )}
      </div>

      {submitted ? (
        <div className="py-4 px-2 sm:px-4 text-center max-w-lg mx-auto space-y-4">
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center rounded-full mx-auto">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Quote request received
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mt-1">
              Thank you, <strong className="text-slate-900">{customerName}</strong>. We have logged your request for{' '}
              <strong className="text-slate-900 tabular-nums">
                {totalUnits} pcs across {items.length} {items.length === 1 ? 'product' : 'products'}
              </strong>{' '}
              and will contact you on <strong className="text-slate-900 tabular-nums">{phone}</strong>.
            </p>
          </div>

          {/* Clean order summary */}
          <div className="text-left bg-white border border-slate-200 rounded-xl max-h-40 overflow-y-auto divide-y divide-slate-100 text-xs">
            {items.map((item, idx) => {
              const prod = PRODUCTS.find((p) => p.id === item.productId);
              if (!prod) return null;
              return (
                <div key={idx} className="px-3 py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-semibold text-slate-900 truncate block">{prod.name}</span>
                    <span className="text-[11px] text-slate-500">{prod.partNo} · {prod.brand}</span>
                  </div>
                  <span className="shrink-0 font-semibold text-slate-800 tabular-nums">
                    {item.quantity} pcs
                  </span>
                </div>
              );
            })}
            <div className="px-3 py-2.5 bg-slate-50 flex items-center justify-between font-semibold text-slate-900 tabular-nums">
              <span>Total quantity</span>
              <span>{totalUnits} pcs</span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={triggerWhatsAppQuotation}
              className="cursor-pointer px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 rounded-lg transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Send on WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={triggerGmailInvoice}
              className="cursor-pointer px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 rounded-lg transition-colors"
              title="Open and compose in Gmail"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email via Gmail</span>
            </button>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="cursor-pointer px-3.5 py-2 border border-slate-300 text-slate-700 hover:text-slate-900 hover:bg-slate-50 font-semibold text-xs rounded-lg transition-colors"
            >
              Edit request
            </button>

            <button
              type="button"
              onClick={handleDiscard}
              className="cursor-pointer px-3.5 py-2 border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 font-semibold text-xs rounded-lg transition-colors"
            >
              Discard
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 1. Order Items Sheet */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-800">
                Products
              </span>
              <span className="text-[11px] text-slate-500">
                Quantities in multiples of 50 pcs
              </span>
            </div>

            {items.length === 0 ? (
              <div className="py-5 px-4 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-2">
                <p className="text-sm font-semibold text-slate-800">No products added</p>
                <p className="text-xs text-slate-600">
                  Use <strong className="text-slate-800">Add product</strong> below, add items from the catalogue, or{' '}
                  <a
                    href="https://wa.me/917030727770?text=Hello%20MD%20AutoTech%2C%20I%20would%20like%20to%20request%20a%20wholesale%20quote."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 font-semibold underline hover:text-emerald-800"
                  >
                    chat on WhatsApp
                  </a>.
                </p>
              </div>
            ) : (
              <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 max-h-[196px] overflow-y-auto bg-white">
                {items.map((item, index) => {
                  const prodObj = PRODUCTS.find((p) => p.id === item.productId) || PRODUCTS[0];
                  return (
                    <div
                      key={`${item.productId}-${index}`}
                      className="px-3 py-2.5 flex items-center justify-between gap-3"
                    >
                      {/* Thumbnail + Info */}
                      <div className="flex items-center gap-2.5 flex-1 min-w-0">
                        <div className="w-9 h-9 bg-slate-50 border border-slate-200 rounded-lg p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                          <img
                            src={prodObj.imageUrl}
                            alt={prodObj.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <select
                            value={item.productId}
                            onChange={(e) => handleProductChange(index, e.target.value)}
                            className="w-full py-1 px-1.5 -ml-1.5 bg-transparent hover:bg-slate-50 focus:bg-white border border-transparent focus:border-slate-300 rounded-md text-xs sm:text-[13px] font-semibold text-slate-900 focus:outline-none cursor-pointer truncate"
                          >
                            {PRODUCTS.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.partNo} — {p.name} ({p.brand})
                              </option>
                            ))}
                          </select>
                          <span className="text-[11px] text-slate-500 block truncate">
                            {prodObj.brand} · {prodObj.vehicleModel}
                          </span>
                        </div>
                      </div>

                      {/* Quantity Stepper + Remove */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="flex items-center bg-white border border-slate-300 rounded-lg overflow-hidden h-8">
                          <button
                            type="button"
                            disabled={item.quantity <= 50}
                            onClick={() => handleDecrementQty(index)}
                            className="w-7 h-full text-slate-700 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center border-r border-slate-200"
                            title="Decrease by 50"
                            aria-label="Decrease quantity by 50"
                          >
                            <Minus className="w-3 h-3" />
                          </button>

                          <span className="px-2.5 min-w-[60px] text-center text-xs font-semibold text-slate-900 tabular-nums">
                            {item.quantity} <span className="text-slate-500 font-normal">pcs</span>
                          </span>

                          <button
                            type="button"
                            onClick={() => handleIncrementQty(index)}
                            className="w-7 h-full text-slate-700 hover:bg-slate-100 cursor-pointer flex items-center justify-center border-l border-slate-200"
                            title="Increase by 50"
                            aria-label="Increase quantity by 50"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemoveProduct(index)}
                          className="cursor-pointer w-8 h-8 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg flex items-center justify-center transition-colors"
                          title="Remove item"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Add Product Button & Inline Picker */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowProductPicker((prev) => !prev);
                  setPickerSearch('');
                }}
                disabled={items.length >= PRODUCTS.length}
                className={`cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed py-2 px-3.5 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1.5 ${
                  showProductPicker
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900'
                }`}
              >
                {showProductPicker ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{showProductPicker ? 'Close list' : 'Add product'}</span>
              </button>

              {showProductPicker && (
                <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      autoFocus
                      value={pickerSearch}
                      onChange={(e) => setPickerSearch(e.target.value)}
                      placeholder="Search by part number, model, or brand"
                      className="w-full pl-8.5 pr-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-slate-900"
                    />
                  </div>

                  <div className="max-h-[195px] overflow-y-auto pr-0.5">
                    {availableProductsToAdd.length === 0 ? (
                      <div className="py-4 px-3 bg-white border border-slate-200 rounded-lg text-center text-xs text-slate-600">
                        No matching products found.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {availableProductsToAdd.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => handleSelectProductToAdd(p.id)}
                            className="group p-2 bg-white hover:border-slate-400 border border-slate-200 rounded-lg transition-colors flex items-stretch gap-2.5 text-left cursor-pointer"
                          >
                            {/* Left: Product Image */}
                            <div className="w-14 h-[64px] bg-slate-50 border border-slate-100 rounded-md p-1 flex items-center justify-center shrink-0 overflow-hidden">
                              <img
                                src={p.imageUrl}
                                alt={p.name}
                                loading="lazy"
                                decoding="async"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>

                            {/* Right: Info + Add */}
                            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                              <div className="min-w-0">
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-[11px] font-medium text-slate-600 truncate">
                                    {p.brand}
                                  </span>
                                  <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded shrink-0 tabular-nums">
                                    {p.partNo}
                                  </span>
                                </div>
                                <span className="text-xs font-semibold text-slate-900 block truncate leading-snug mt-0.5">
                                  {p.name}
                                </span>
                              </div>

                              <div className="flex items-center justify-between gap-1 pt-1">
                                <span className="text-[11px] text-slate-500 truncate">
                                  {p.vehicleModel}
                                </span>
                                <span className="shrink-0 px-2 py-0.5 text-[11px] font-semibold text-slate-900 group-hover:text-white bg-slate-100 group-hover:bg-red-600 rounded transition-colors">
                                  Add
                                </span>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 2. Contact Details */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <span className="text-xs font-semibold text-slate-800 block">
              Contact details
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-700 block">
                  Full name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Enter your name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-700 block">
                  Phone / WhatsApp <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  title="Enter a 10-digit mobile number"
                  required
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 tabular-nums"
                />
              </div>
            </div>

            {showOptionalDetails && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                <div className="space-y-1">
                  <label className="text-[11px] font-medium text-slate-700 block">
                    Business / shop name
                  </label>
                  <input
                    type="text"
                    name="organization"
                    autoComplete="organization"
                    placeholder="Optional"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-medium text-slate-700 block">
                    Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="Optional"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-medium text-slate-700 block">
                    City, state
                  </label>
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="Optional"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-medium text-slate-700 block">
                    Notes
                  </label>
                  <input
                    type="text"
                    name="notes"
                    placeholder="Delivery or packing notes"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowOptionalDetails((prev) => !prev)}
              className="cursor-pointer text-xs font-medium text-slate-700 hover:text-slate-900 inline-flex items-center gap-1 transition-colors"
            >
              {showOptionalDetails ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5 text-slate-600" />
                  <span>Hide optional details</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
                  <span>Add optional details</span>
                  <span className="text-slate-500 font-normal">(shop name, email, city, notes)</span>
                </>
              )}
            </button>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleDiscard}
              className="cursor-pointer py-2.5 px-4 border border-slate-300 text-slate-700 hover:text-red-600 hover:border-red-200 hover:bg-red-50 font-semibold text-xs sm:text-sm rounded-lg transition-colors shrink-0"
              title="Discard quote and clear cart"
            >
              Discard
            </button>

            <button
              type="submit"
              disabled={items.length === 0}
              className="flex-1 sm:flex-none sm:min-w-[200px] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed py-2.5 px-5 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs sm:text-sm rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Submit quote request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
