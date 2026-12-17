'use client';

import { useStore } from '@/context/StoreContext';
import { formatDate, formatINR } from '@/lib/format';

export function CustomersManager() {
  const { customers } = useStore();

  return (
    <div className="space-y-6">
      <p className="text-sm text-ink-muted">
        View registered NatureCart shoppers, order frequency, and lifetime spend.
      </p>

      <div className="rounded-2xl bg-white border border-sage-medium shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-sage-light/70 border-b border-sage-medium text-xs text-ink-subtle uppercase">
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">City</th>
                <th className="py-3.5 px-4">Joined</th>
                <th className="py-3.5 px-4">Orders</th>
                <th className="py-3.5 px-4">Total Spent</th>
                <th className="py-3.5 px-4">Tier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-light">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-cream/40">
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-ink">{c.name}</p>
                    <p className="text-xs text-ink-subtle">
                      {c.email} • {c.phone}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-ink-muted">{c.city}</td>
                  <td className="py-3.5 px-4 text-xs text-ink-muted">
                    {formatDate(c.joinedAt)}
                  </td>
                  <td className="py-3.5 px-4 font-medium">{c.ordersCount}</td>
                  <td className="py-3.5 px-4 font-bold text-forest">
                    {formatINR(c.totalSpent)}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${
                        c.status === 'vip'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-mint text-forest'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
