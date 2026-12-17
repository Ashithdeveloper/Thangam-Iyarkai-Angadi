'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  CheckCircle2,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { evaluatePincode } from '@/lib/pincode';
import { ProductCard } from '@/features/storefront/ProductCard';
import { EmptyState } from '@/components/ui/StateFeedback';

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const { products, wishlist, toggleWishlist, addToCart, pincodeRules, settings } =
    useStore();

  const product = products.find((p) => p.slug === params.slug);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeChecked, setPincodeChecked] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Product not found"
          description="This item may have been moved or is no longer listed."
          actionLabel="Back to Shop"
          actionHref="/shop"
        />
      </div>
    );
  }

  const variant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const isWishlisted = wishlist.includes(product.id);
  const isOutOfStock = product.status === 'out_of_stock' || variant.stock <= 0;

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.status !== 'draft')
    .slice(0, 4);

  const pincodeResult = pincodeChecked
    ? evaluatePincode(pincodeChecked, variant.price * quantity, pincodeRules, settings)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-muted mb-6">
        <Link href="/" className="hover:text-forest">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-forest">Shop</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-forest font-medium truncate">{product.name}</span>
      </nav>

      {/* Product Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl bg-white border border-sage-medium overflow-hidden shadow-card aspect-[4/3]">
            <img
              src={product.images[selectedImageIdx] ?? product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`h-20 w-24 rounded-2xl overflow-hidden border-2 transition-all bg-white ${
                    selectedImageIdx === idx
                      ? 'border-forest shadow-soft'
                      : 'border-sage-medium opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest">
                {product.categoryName}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-0.5">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  isOutOfStock
                    ? 'bg-rose-50 text-rose-700 border border-rose-200'
                    : variant.stock <= 10
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                }`}
              >
                {isOutOfStock
                  ? 'Out of Stock'
                  : variant.stock <= 10
                    ? `Only ${variant.stock} left`
                    : `In Stock (${variant.stock} units)`}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
              {product.name}
            </h1>
            <p className="text-sm text-ink-muted mt-1">{product.subtitle}</p>
            <p className="text-xs text-leaf font-medium mt-2 inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              Origin: {product.origin}
            </p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold text-forest">
              {formatINR(variant.price)}
            </span>
            {variant.compareAtPrice && (
              <span className="text-base text-ink-subtle line-through">
                {formatINR(variant.compareAtPrice)}
              </span>
            )}
            <span className="text-xs text-ink-muted">/ {variant.label} (incl. taxes)</span>
          </div>

          {/* Variants */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-2">
              Select Pack Size
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    setSelectedVariantIdx(idx);
                    setQuantity(1);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium border transition-all ${
                    idx === selectedVariantIdx
                      ? 'bg-forest text-white border-forest shadow-soft'
                      : 'bg-white text-ink border-sage-medium hover:border-forest/50'
                  }`}
                >
                  {v.label} — {formatINR(v.price)}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart + Wishlist */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="inline-flex items-center rounded-xl border border-sage-medium bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-3 text-ink-muted hover:text-forest"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(variant.stock || 10, q + 1))
                }
                aria-label="Increase quantity"
                className="p-3 text-ink-muted hover:text-forest"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={isOutOfStock}
              onClick={() => addToCart(product.id, variant.id, quantity)}
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-xl bg-forest hover:bg-forest-600 disabled:bg-sage-muted text-white px-6 py-3.5 text-sm font-semibold shadow-card transition-all active:scale-[0.99]"
            >
              <ShoppingCart className="h-4 w-4" />
              {isOutOfStock
                ? 'Currently Out of Stock'
                : `Add to Cart • ${formatINR(variant.price * quantity)}`}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className={`rounded-xl border p-3.5 transition-colors ${
                isWishlisted
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-sage-medium text-ink-muted hover:text-rose-600'
              }`}
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Pincode & COD Checker */}
          <div className="rounded-2xl bg-sage-light/80 border border-sage-medium p-4 space-y-2.5">
            <p className="text-xs font-semibold text-ink flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-forest" />
              Check Delivery &amp; COD Availability
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincodeInput}
                onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit pincode (e.g. 600020 or 400001)"
                className="flex-1 rounded-xl border border-sage-medium bg-white px-3.5 py-2 text-sm focus:outline-none focus:border-forest"
              />
              <button
                type="button"
                onClick={() => setPincodeChecked(pincodeInput)}
                className="rounded-xl bg-forest text-white px-4 py-2 text-xs font-semibold hover:bg-forest-600 transition-colors"
              >
                Check
              </button>
            </div>
            {pincodeResult && (
              <p
                className={`text-xs font-medium ${
                  !pincodeResult.isValidFormat || !pincodeResult.isServiceable
                    ? 'text-rose-700'
                    : 'text-forest'
                }`}
              >
                {pincodeResult.message}
              </p>
            )}
          </div>

          {/* Description & Highlights */}
          <div className="space-y-3 pt-2 border-t border-sage-medium/70">
            <p className="text-sm text-ink-muted leading-relaxed">
              {product.description}
            </p>
            <ul className="space-y-2">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-ink">
                  <CheckCircle2 className="h-4 w-4 text-leaf shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex items-center gap-2 text-xs text-ink-subtle">
              <ShieldCheck className="h-4 w-4 text-forest" />
              <span>SKU: {variant.sku} • Hygienically packed in food-grade pouches</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 pt-12 border-t border-sage-medium/60">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink mb-6">
          You May Also Like
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
