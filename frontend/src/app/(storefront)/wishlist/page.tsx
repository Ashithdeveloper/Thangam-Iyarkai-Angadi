'use client';

import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/features/storefront/ProductCard';
import { EmptyState } from '@/components/ui/StateFeedback';

export default function WishlistPage() {
  const { wishlist, products } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
          Your Wishlist
        </h1>
        <p className="text-sm text-ink-muted mt-1">
          {savedProducts.length} saved natural essentials
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Tap the heart icon on any product card to save your favourite natural staples here."
          actionLabel="Explore Products"
          actionHref="/shop"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
