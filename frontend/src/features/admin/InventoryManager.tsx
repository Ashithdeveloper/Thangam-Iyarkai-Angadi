'use client';

import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';

export function InventoryManager() {
  const { products, updateVariantStock } = useStore();

  return (
    <div className="space-y-6">
      <p className="text-sm text-ink-muted">
        Adjust stock levels per pack size. Variants with 10 or fewer units are flagged as low stock.
      </p>

      <div className="rounded-2xl bg-white border border-sage-medium shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-sage-light/70 border-b border-sage-medium text-xs text-ink-subtle uppercase">
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Pack</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Stock Level</th>
                <th className="py-3.5 px-4">Health</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-light">
              {products.flatMap((product) =>
                product.variants.map((variant) => {
                  const isLow = variant.stock > 0 && variant.stock <= 10;
                  const isOut = variant.stock === 0;
                  return (
                    <tr key={variant.id} className="hover:bg-cream/40">
                      <td className="py-3 px-4 font-semibold text-ink">{product.name}</td>
                      <td className="py-3 px-4 text-xs font-mono text-ink-muted">{variant.sku}</td>
                      <td className="py-3 px-4">{variant.label}</td>
                      <td className="py-3 px-4 font-medium text-forest">
                        {formatINR(variant.price)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateVariantStock(product.id, variant.id, variant.stock - 5)
                            }
                            className="rounded-lg border border-sage-medium px-2 py-1 text-xs font-semibold hover:bg-sage-light"
                          >
                            -5
                          </button>
                          <input
                            type="number"
                            min={0}
                            value={variant.stock}
                            onChange={(e) =>
                              updateVariantStock(
                                product.id,
                                variant.id,
                                Number(e.target.value)
                              )
                            }
                            aria-label={`Stock for ${product.name} ${variant.label}`}
                            className="w-16 rounded-lg border border-sage-medium px-2 py-1 text-center text-sm font-semibold"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateVariantStock(product.id, variant.id, variant.stock + 5)
                            }
                            className="rounded-lg border border-sage-medium px-2 py-1 text-xs font-semibold hover:bg-sage-light"
                          >
                            +5
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isOut
                              ? 'bg-rose-50 text-rose-700'
                              : isLow
                                ? 'bg-amber-50 text-amber-800'
                                : 'bg-mint text-forest'
                          }`}
                        >
                          {isOut ? 'Out of Stock' : isLow ? 'Low Stock' : 'Healthy'}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
