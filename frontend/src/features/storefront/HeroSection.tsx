'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Leaf } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function HeroSection() {
  const { banners } = useStore();
  const activeBanners = banners.filter((b) => b.isActive);
  const [activeIndex, setActiveIndex] = useState(0);

  const current = activeBanners[activeIndex % Math.max(activeBanners.length, 1)] ?? banners[0];

  if (!current) return null;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream via-sage-light to-mint-soft border-b border-sage-medium/60">
      {/* Subtle botanical leaf decoration */}
      <div className="pointer-events-none absolute -top-10 -left-10 h-48 w-48 rounded-full bg-mint/60 blur-2xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/3 h-40 w-40 rounded-full bg-sage/70 blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 lg:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5 z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/85 border border-sage-medium px-3.5 py-1.5 text-xs font-semibold text-forest shadow-soft">
                <Leaf className="h-3.5 w-3.5 text-leaf" />
                <span>{current.eyebrow}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-forest leading-[1.12] tracking-tight">
                {current.title}
              </h1>

              <p className="text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed">
                {current.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={current.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-forest hover:bg-forest-600 text-white px-7 py-3.5 text-sm font-semibold shadow-card hover:shadow-card-hover transition-all active:scale-[0.98]"
                >
                  {current.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-white/90 hover:bg-white border border-sage-medium px-6 py-3.5 text-sm font-semibold text-forest transition-colors"
                >
                  Our Farm Story
                </Link>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-card-hover border border-white/80 bg-cream-warm aspect-[16/10]">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/15 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Dots */}
        {activeBanners.length > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            {activeBanners.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show banner ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  idx === activeIndex
                    ? 'w-7 bg-forest'
                    : 'w-2.5 bg-sage-muted/50 hover:bg-leaf'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
