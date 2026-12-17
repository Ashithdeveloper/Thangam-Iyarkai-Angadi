'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/features/storefront/ProductCard';
import { EmptyState, ProductGridSkeleton } from '@/components/ui/StateFeedback';

const PAGE_SIZE = 6;

function ShopCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const initialSort = searchParams.get('sort') || 'featured';

  const { products, categories, isHydrated, searchQuery, setSearchQuery } = useStore();

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [localQuery, setLocalQuery] = useState(initialQuery || searchQuery);
  const [sortBy, setSortBy] = useState(initialSort);
  const [maxPrice, setMaxPrice] = useState(1200);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredProducts = useMemo(() => {
    const query = localQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (product.status === 'draft') return false;

      if (selectedCategory !== 'all') {
        const matchedCat = categories.find((c) => c.slug === selectedCategory);
        if (matchedCat && product.categoryId !== matchedCat.id) return false;
      }

      const lowestPrice = Math.min(...product.variants.map((v) => v.price));
      if (lowestPrice > maxPrice) return false;

      if (query) {
        const haystack = `${product.name} ${product.subtitle} ${product.categoryName} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      const priceA = a.variants[0]?.price ?? 0;
      const priceB = b.variants[0]?.price ?? 0;
      if (sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-desc') return priceB - priceA;
      if (sortBy === 'popular') return b.reviewCount - a.reviewCount;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(b.isFeatured) - Number(a.isFeatured);
    });
  }, [products, categories, selectedCategory, localQuery, maxPrice, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const resetFilters = () => {
    setSelectedCategory('all');
    setLocalQuery('');
    setSearchQuery('');
    setSortBy('featured');
    setMaxPrice(1200);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
            Pure &amp; Unrefined Pantry
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1">
            Shop Natural Products
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Showing {filteredProducts.length} authentic farm-sourced products
          </p>
        </div>

        {/* Search + Sort Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="h-4 w-4 text-ink-subtle absolute left-3.5 top-3" />
            <input
              type="search"
              value={localQuery}
              onChange={(e) => {
                setLocalQuery(e.target.value);
                setSearchQuery(e.target.value);
              }}
              placeholder="Filter by name..."
              aria-label="Filter products by name"
              className="w-56 sm:w-64 rounded-xl border border-sage-medium bg-white pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-forest"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="rounded-xl border border-sage-medium bg-white px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-forest"
          >
            <option value="featured">Sort: Featured</option>
            <option value="popular">Sort: Best Selling</option>
            <option value="rating">Sort: Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="rounded-2xl bg-white border border-sage-medium/80 p-5 shadow-soft space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-sm text-ink flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-forest" />
                Filters
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-medium text-leaf hover:text-forest inline-flex items-center gap-1"
              >
                <X className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-2.5">
                Categories
              </p>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`w-full text-left rounded-xl px-3 py-2 text-sm transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-mint text-forest font-semibold'
                      : 'text-ink-muted hover:bg-sage-light'
                  }`}
                >
                  All Categories
                </button>
                {categories
                  .filter((c) => c.isActive)
                  .map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.slug);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className={`w-full text-left rounded-xl px-3 py-2 text-sm transition-colors ${
                        selectedCategory === cat.slug
                          ? 'bg-mint text-forest font-semibold'
                          : 'text-ink-muted hover:bg-sage-light'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="pt-4 border-t border-sage-light">
              <div className="flex items-center justify-between text-xs font-semibold text-ink mb-2">
                <span>Max Starting Price</span>
                <span className="text-forest">Up to ₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={100}
                max={1200}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Maximum price filter"
                className="w-full accent-forest cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-ink-subtle mt-1">
                <span>₹100</span>
                <span>₹1,200</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {!isHydrated ? (
            <ProductGridSkeleton count={6} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              title="No matching natural products"
              description="Try clearing your search or adjusting the category and price filters."
              actionLabel="Reset All Filters"
              onAction={resetFilters}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="rounded-full border border-forest text-forest hover:bg-forest hover:text-white px-8 py-3 text-sm font-semibold transition-colors"
                  >
                    Load More Products ({filteredProducts.length - visibleProducts.length} more)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <ProductGridSkeleton count={6} />
        </div>
      }
    >
      <ShopCatalogContent />
    </Suspense>
  );
}
