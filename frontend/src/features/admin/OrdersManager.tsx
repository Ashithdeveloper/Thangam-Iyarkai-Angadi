'use client';

import React, { useState } from 'react';
import { Eye } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatDate, formatINR, ORDER_STATUS_META } from '@/lib/format';
import { Order, OrderStatus } from '@/types/store';
import { Modal } from '@/components/ui/Modal';

const STATUS_OPTIONS: OrderStatus[] = [
  'pending',
  'confirmed',
  'packed',
  'shipped',
  'delivered',
  'cancelled',
];

export function OrdersManager() {
  const { orders, updateOrderStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered =
    statusFilter === 'all'
      ? orders
      : orders.filter((o) => o.orderStatus === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {(['all', ...STATUS_OPTIONS] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold capitalize transition-colors ${
                statusFilter === status
                  ? 'bg-forest text-white'
                  : 'bg-white border border-sage-medium text-ink-muted hover:text-forest'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-sage-medium shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-sage-light/70 border-b border-sage-medium text-xs text-ink-subtle uppercase">
                <th className="py-3.5 px-4">Order #</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Total</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-light">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-cream/40">
                  <td className="py-3.5 px-4 font-semibold text-ink">{order.orderNumber}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-ink">{order.customerName}</p>
                    <p className="text-xs text-ink-subtle">
                      {order.shippingAddress.city} ({order.shippingAddress.pincode})
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-ink-muted">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="py-3.5 px-4 text-xs uppercase font-semibold text-ink-muted">
                    {order.paymentMethod}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-forest">
                    {formatINR(order.total)}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={order.orderStatus}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value as OrderStatus)
                      }
                      aria-label={`Update status for ${order.orderNumber}`}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                        ORDER_STATUS_META[order.orderStatus].badgeClass
                      }`}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {ORDER_STATUS_META[s].label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-forest hover:bg-sage-light"
                    >
                      <Eye className="h-4 w-4" />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Order ${selectedOrder.orderNumber}` : ''}
        subtitle={selectedOrder ? `Placed ${formatDate(selectedOrder.createdAt)}` : ''}
      >
        {selectedOrder && (
          <div className="space-y-4 text-sm">
            <div className="rounded-xl bg-sage-light/60 p-4 space-y-1">
              <p className="font-semibold text-ink">{selectedOrder.customerName}</p>
              <p className="text-xs text-ink-muted">
                {selectedOrder.customerEmail} • {selectedOrder.customerPhone}
              </p>
              <p className="text-xs text-ink-muted pt-1">
                {selectedOrder.shippingAddress.line1}, {selectedOrder.shippingAddress.city},{' '}
                {selectedOrder.shippingAddress.state} - {selectedOrder.shippingAddress.pincode}
              </p>
            </div>
            <div className="space-y-2">
              {selectedOrder.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b border-sage-light pb-2"
                >
                  <div>
                    <p className="font-medium text-ink">{item.productName}</p>
                    <p className="text-xs text-ink-muted">
                      {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-forest">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-bold text-base pt-2">
              <span>Total ({selectedOrder.paymentMethod.toUpperCase()})</span>
              <span className="text-forest">{formatINR(selectedOrder.total)}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
