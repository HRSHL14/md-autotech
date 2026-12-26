/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export function ProductsSkeleton() {
  return (
    <div className="w-full space-y-4 sm:space-y-6 pt-5 sm:pt-7 pb-6 px-2 sm:px-6 lg:px-8 max-w-[1440px] mx-auto animate-pulse" aria-busy="true" aria-label="Loading products">
      {/* Page Header Skeleton */}
      <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="h-8 w-72 max-w-full bg-slate-200 rounded-lg" />
        <div className="h-9 w-48 bg-slate-200 rounded-lg" />
      </div>

      {/* Main Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-start">
        {/* Desktop Sidebar Skeleton */}
        <div className="hidden lg:block lg:col-span-3">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-5">
            <div className="h-10 w-full bg-slate-200/80 rounded-xl" />
            <div className="space-y-2.5">
              <div className="h-4 w-28 bg-slate-200 rounded" />
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-9 w-full bg-slate-100 rounded-lg" />
              ))}
            </div>
          </div>
        </div>

        {/* Product Cards Skeleton */}
        <div className="lg:col-span-9 grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-xl sm:rounded-2xl p-2 sm:p-4 lg:p-5 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="aspect-[934/1250] sm:aspect-[934/1400] w-full bg-slate-200/70 rounded-lg sm:rounded-2xl mb-1.5 sm:mb-3" />
                <div className="space-y-1.5 px-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="h-3 w-12 bg-slate-200 rounded" />
                    <div className="h-3 w-16 bg-slate-100 rounded" />
                  </div>
                  <div className="h-4 sm:h-5 w-3/4 bg-slate-200 rounded" />
                </div>
              </div>
              <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="h-3 w-20 bg-slate-100 rounded" />
                <div className="h-6 w-16 bg-slate-200/80 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function QualitySkeleton() {
  return (
    <div className="w-full max-w-[1440px] mx-auto pt-5 sm:pt-7 pb-10 space-y-6 animate-pulse" aria-busy="true" aria-label="Loading quality page">
      <div className="border-b border-slate-200 pb-3 space-y-2">
        <div className="h-8 w-64 max-w-full bg-slate-200 rounded-lg" />
        <div className="h-4 w-96 max-w-full bg-slate-100 rounded" />
      </div>
      <div className="flex gap-3 h-[340px] sm:h-[420px]">
        <div className="flex-[3] bg-slate-200/80 rounded-2xl" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="hidden sm:block flex-1 bg-slate-200/60 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export function AboutSkeleton() {
  return (
    <div className="w-full max-w-[1440px] mx-auto pt-5 sm:pt-7 pb-10 space-y-8 animate-pulse" aria-busy="true" aria-label="Loading about page">
      <div className="border-b border-slate-200 pb-3 space-y-2">
        <div className="h-8 w-56 max-w-full bg-slate-200 rounded-lg" />
        <div className="h-4 w-80 max-w-full bg-slate-100 rounded" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="h-56 bg-slate-200/80 rounded-2xl" />
        <div className="h-56 bg-slate-200/60 rounded-2xl" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-40 bg-slate-200/70 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
