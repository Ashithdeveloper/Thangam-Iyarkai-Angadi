'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Product } from '@/types/store';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const variant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const isWishlisted = wishlist.includes(product.id);
  const isOutOfStock = product.status === 'out_of_stock' || (variant?.stock ?? 0) <= 0;

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group rounded-2xl bg-white border border-sage-medium/80 shadow-card hover:shadow-card-hover transition-shadow overflow-hidden flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-cream-warm/70 overflow-hidden">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Top Left Tag */}
        {product.tags[0] && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-xs border border-sage-medium px-2.5 py-0.5 text-[11px] font-semibold text-forest">
            {product.tags[0]}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center border transition-all shadow-soft ${
            isWishlisted
              ? 'bg-rose-50 border-rose-200 text-rose-600'
              : 'bg-white/95 border-sage-medium/70 text-ink-muted hover:text-rose-600'
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-ink-subtle mb-1">
            <span>{product.categoryName}</span>
            <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
              {product.rating}
            </span>
          </div>

          <Link href={`/product/${product.slug}`}>
            <h3 className="font-semibold text-base text-ink group-hover:text-forest transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-ink-muted mt-0.5 line-clamp-1">{product.subtitle}</p>

          {/* Compact Variant Selector */}
          {product.variants.length > 1 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {product.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`rounded-lg px-2 py-0.5 text-[11px] font-medium border transition-colors ${
                    idx === selectedVariantIdx
                      ? 'bg-mint border-forest/40 text-forest font-semibold'
                      : 'bg-cream/60 border-sage-medium text-ink-muted hover:border-forest/30'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Price + Add to Cart */}
        <div className="pt-2 border-t border-sage-light flex items-center justify-between gap-2">
          <div>
            <span className="text-base font-bold text-ink">{formatINR(variant.price)}</span>
            <span className="text-xs text-ink-muted ml-1">/ {variant.label}</span>
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={() => addToCart(product.id, variant.id, 1)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
              isOutOfStock
                ? 'bg-sage-light text-ink-subtle cursor-not-allowed'
                : 'bg-leaf hover:bg-forest text-white shadow-soft active:scale-95'
            }`}
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            {isOutOfStock ? 'Sold Out' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
