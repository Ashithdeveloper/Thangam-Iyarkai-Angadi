'use client';

import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  IndianRupee,
  MapPin,
  Package,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatDate, formatINR, ORDER_STATUS_META } from '@/lib/format';

const MONTHLY_SALES = [
  { month: 'Jul', revenue: 42000 },
  { month: 'Aug', revenue: 51500 },
  { month: 'Sep', revenue: 48200 },
  { month: 'Oct', revenue: 64800 },
  { month: 'Nov', revenue: 79400 },
  { month: 'Dec', revenue: 92600 },
];

export function DashboardOverview() {
  const { orders, products, pincodeRules, customers } = useStore();

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const codEnabledCount = pincodeRules.filter((r) => r.codEligible && r.isServiceable).length;
  const lowStockVariants = products.flatMap((p) =>
    p.variants
      .filter((v) => v.stock <= 10)
      .map((v) => ({ productName: p.name, variantLabel: v.label, stock: v.stock }))
  );

  const maxChart = Math.max(...MONTHLY_SALES.map((m) => m.revenue));

  return (
    <div className="space-y-8">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft">
          <div className="flex items-center justify-between text-ink-muted text-xs font-semibold">
            <span>Recent Orders Revenue</span>
            <div className="h-9 w-9 rounded-xl bg-mint text-forest flex items-center justify-center">
              <IndianRupee className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-ink mt-2">{formatINR(totalRevenue)}</p>
          <p className="text-xs text-leaf font-medium mt-1 inline-flex items-center gap-1">
            <TrendingUp className="h-3.5 w-3.5" /> +16.4% vs last month
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft">
          <div className="flex items-center justify-between text-ink-muted text-xs font-semibold">
            <span>Total Orders</span>
            <div className="h-9 w-9 rounded-xl bg-mint text-forest flex items-center justify-center">
              <ShoppingBag className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-ink mt-2">{orders.length}</p>
          <p className="text-xs text-ink-muted mt-1">
            {orders.filter((o) => o.orderStatus === 'pending').length} pending fulfillment
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft">
          <div className="flex items-center justify-between text-ink-muted text-xs font-semibold">
            <span>Active Products</span>
            <div className="h-9 w-9 rounded-xl bg-mint text-forest flex items-center justify-center">
              <Package className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-ink mt-2">{products.length}</p>
          <p className="text-xs text-ink-muted mt-1">
            {customers.length} registered customers
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft">
          <div className="flex items-center justify-between text-ink-muted text-xs font-semibold">
            <span>COD Eligible Pincodes</span>
            <div className="h-9 w-9 rounded-xl bg-mint text-forest flex items-center justify-center">
              <MapPin className="h-4 w-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-ink mt-2">{codEnabledCount}</p>
          <Link
            href="/admin/cod"
            className="text-xs text-forest font-semibold mt-1 inline-flex items-center gap-1 hover:underline"
          >
            Manage COD rules <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Chart + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-8 rounded-2xl bg-white border border-sage-medium p-6 shadow-soft">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-xl font-bold text-ink">Monthly Sales Trend</h2>
              <p className="text-xs text-ink-muted">Gross natural product revenue (₹)</p>
            </div>
            <span className="rounded-full bg-sage-light px-3 py-1 text-xs font-semibold text-forest">
              H2 2026
            </span>
          </div>

          <div className="grid grid-cols-6 gap-3 items-end h-52 pt-4">
            {MONTHLY_SALES.map((bar) => {
              const heightPct = Math.round((bar.revenue / maxChart) * 100);
              return (
                <div key={bar.month} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] font-semibold text-forest">
                    ₹{Math.round(bar.revenue / 1000)}k
                  </span>
                  <div className="w-full max-w-[44px] bg-sage-light rounded-t-xl flex items-end h-36 overflow-hidden">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-gradient-to-t from-forest to-leaf rounded-t-xl transition-all duration-500"
                    />
                  </div>
                  <span className="text-xs font-medium text-ink-muted">{bar.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-sage-medium p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-bold text-ink">Low Stock Alerts</h2>
              <AlertTriangle className="h-5 w-5 text-amber-600" />
            </div>

            {lowStockVariants.length === 0 ? (
              <p className="text-sm text-ink-muted">All product variants are well stocked.</p>
            ) : (
              <div className="space-y-3">
                {lowStockVariants.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-amber-50/70 border border-amber-200 px-3.5 py-2.5 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-semibold text-ink">{item.productName}</p>
                      <p className="text-ink-muted">Pack: {item.variantLabel}</p>
                    </div>
                    <span className="font-bold text-amber-800">{item.stock} left</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/admin/inventory"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-sage-light hover:bg-mint text-forest text-xs font-semibold py-2.5 transition-colors"
          >
            Update Inventory →
          </Link>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="rounded-2xl bg-white border border-sage-medium p-6 shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl font-bold text-ink">Recent Orders</h2>
          <Link href="/admin/orders" className="text-xs font-semibold text-forest hover:underline">
            View All Orders →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-sage-light text-xs text-ink-subtle uppercase">
                <th className="py-3 pr-4">Order</th>
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Payment</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-light">
              {orders.slice(0, 5).map((order) => {
                const meta = ORDER_STATUS_META[order.orderStatus];
                return (
                  <tr key={order.id} className="hover:bg-cream/50">
                    <td className="py-3 pr-4 font-semibold text-ink">{order.orderNumber}</td>
                    <td className="py-3 pr-4">
                      <p className="font-medium text-ink">{order.customerName}</p>
                      <p className="text-xs text-ink-subtle">{order.shippingAddress.city}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs text-ink-muted">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="py-3 pr-4 text-xs uppercase font-medium text-ink-muted">
                      {order.paymentMethod}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                    </td>
                    <td className="py-3 text-right font-bold text-forest">
                      {formatINR(order.total)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
