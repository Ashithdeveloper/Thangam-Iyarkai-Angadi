'use client';

import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { EmptyState } from '@/components/ui/StateFeedback';

export default function CartPage() {
  const {
    cart,
    products,
    cartSubtotal,
    settings,
    updateCartQty,
    removeFromCart,
  } = useStore();

  const shippingEstimate =
    cartSubtotal === 0 || cartSubtotal >= settings.freeShippingThreshold
      ? 0
      : settings.defaultShippingCharge;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Your NatureCart is empty"
          description="Explore our pure Udangudi Karupatti, Nattu Sarkarai, Sukku Powder, and raw forest honey."
          actionLabel="Explore Natural Products"
          actionHref="/shop"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mb-2">
        Shopping Cart
      </h1>
      <p className="text-sm text-ink-muted mb-8">
        Review your natural selections before proceeding to pincode &amp; payment verification.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            const variant = product?.variants.find((v) => v.id === item.variantId);
            if (!product || !variant) return null;

            return (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="rounded-2xl bg-white border border-sage-medium/80 p-4 sm:p-5 shadow-soft flex flex-col sm:flex-row items-start sm:items-center gap-4"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="h-24 w-28 rounded-xl overflow-hidden bg-cream-warm shrink-0 border border-sage-light"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link href={`/product/${product.slug}`}>
                    <h2 className="font-semibold text-base text-ink hover:text-forest transition-colors">
                      {product.name}
                    </h2>
                  </Link>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Pack Size: <span className="font-medium text-ink">{variant.label}</span> •{' '}
                    {formatINR(variant.price)} each
                  </p>

                  <div className="mt-3 flex items-center gap-4">
                    <div className="inline-flex items-center rounded-xl border border-sage-medium bg-cream/60">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(item.productId, item.variantId, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="p-2 text-ink-muted hover:text-forest"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(item.productId, item.variantId, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="p-2 text-ink-muted hover:text-forest"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>

                <div className="sm:text-right self-end sm:self-center">
                  <p className="text-lg font-bold text-forest">
                    {formatINR(variant.price * item.quantity)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="rounded-3xl bg-white border border-sage-medium p-6 shadow-card sticky top-24 space-y-5">
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-forest" />
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span className="font-semibold text-ink">{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Estimated Shipping</span>
                <span className="font-semibold text-forest">
                  {shippingEstimate === 0 ? 'FREE' : formatINR(shippingEstimate)}
                </span>
              </div>
              {cartSubtotal < settings.freeShippingThreshold && (
                <p className="text-xs rounded-xl bg-mint-soft text-forest p-2.5 border border-forest-100">
                  Add {formatINR(settings.freeShippingThreshold - cartSubtotal)} more for free
                  standard delivery.
                </p>
              )}
              <div className="pt-3 border-t border-sage-light flex justify-between text-base font-bold text-ink">
                <span>Estimated Total</span>
                <span className="text-forest">
                  {formatINR(cartSubtotal + shippingEstimate)}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-forest hover:bg-forest-600 text-white py-3.5 px-5 text-sm font-semibold shadow-soft transition-colors"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/shop"
              className="block text-center text-xs font-semibold text-leaf hover:text-forest"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
