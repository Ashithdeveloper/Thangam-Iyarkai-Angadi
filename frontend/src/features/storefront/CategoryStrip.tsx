'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function CategoryStrip() {
  const { categories } = useStore();
  const activeCategories = categories.filter((c) => c.isActive);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-4">
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
          Shop by Category
        </h2>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf transition-colors"
        >
          View All Categories
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {activeCategories.map((cat) => (
          <motion.div key={cat.id} whileHover={{ y: -3 }} transition={{ duration: 0.18 }}>
            <Link
              href={`/shop?category=${cat.slug}`}
              className="flex items-center gap-3.5 rounded-2xl bg-sage hover:bg-mint border border-sage-medium/80 p-3 shadow-soft hover:shadow-card transition-all group"
            >
              <div className="h-14 w-16 rounded-xl overflow-hidden bg-white shrink-0 border border-white">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-ink group-hover:text-forest truncate">
                  {cat.name}
                </h3>
                <p className="text-[11px] text-ink-muted mt-0.5">
                  Explore range
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
