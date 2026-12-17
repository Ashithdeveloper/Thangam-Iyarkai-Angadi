'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { HeroSection } from '@/features/storefront/HeroSection';
import { TrustHighlights } from '@/features/storefront/TrustHighlights';
import { CategoryStrip } from '@/features/storefront/CategoryStrip';
import { ProductCard } from '@/features/storefront/ProductCard';
import { AboutSection } from '@/features/storefront/AboutSection';
import { TestimonialsSection } from '@/features/storefront/TestimonialsSection';
import { NewsletterSection } from '@/features/storefront/NewsletterSection';
import { ProductGridSkeleton } from '@/components/ui/StateFeedback';

export default function HomePage() {
  const { products, isHydrated } = useStore();

  const featuredProducts = products
    .filter((p) => p.status !== 'draft' && p.isFeatured)
    .slice(0, 4);

  const bestSellers = products
    .filter((p) => p.status !== 'draft' && p.isBestSeller)
    .slice(0, 4);

  return (
    <>
      <HeroSection />
      <TrustHighlights />
      <CategoryStrip />

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
              Featured Products
            </h2>
            <p className="text-sm text-ink-muted mt-1">
              Signature harvests crafted without chemicals or preservatives
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf transition-colors shrink-0"
          >
            View All Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {!isHydrated ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Best Sellers */}
      <section className="bg-sage-light/60 border-y border-sage-medium/60 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                Customer Best Sellers
              </h2>
              <p className="text-sm text-ink-muted mt-1">
                Most reordered everyday essentials across Indian homes
              </p>
            </div>
            <Link
              href="/shop?sort=popular"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-leaf transition-colors shrink-0"
            >
              Shop Best Sellers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {!isHydrated ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <AboutSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
