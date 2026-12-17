'use client';

import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function SettingsManager() {
  const { settings, updateSettings } = useStore();
  const [form, setForm] = useState(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-sage-medium p-6 sm:p-8 shadow-soft max-w-2xl space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl font-bold text-ink">Store Settings</h2>
        <p className="text-xs text-ink-muted mt-0.5">
          Global storefront branding, announcement bar, and payment/shipping defaults.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-ink-muted mb-1">Store Name</label>
          <input
            type="text"
            value={form.storeName}
            onChange={(e) => setForm({ ...form, storeName: e.target.value })}
            className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink-muted mb-1">Tagline</label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-muted mb-1">
          Top Announcement Bar Text (use | to separate items)
        </label>
        <input
          type="text"
          value={form.announcementText}
          onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
          className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-ink-muted mb-1">
            Default Shipping Charge (₹)
          </label>
          <input
            type="number"
            value={form.defaultShippingCharge}
            onChange={(e) =>
              setForm({ ...form, defaultShippingCharge: Number(e.target.value) })
            }
            className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink-muted mb-1">
            Free Shipping Threshold (₹)
          </label>
          <input
            type="number"
            value={form.freeShippingThreshold}
            onChange={(e) =>
              setForm({ ...form, freeShippingThreshold: Number(e.target.value) })
            }
            className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6 pt-2">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={form.razorpayEnabled}
            onChange={(e) => setForm({ ...form, razorpayEnabled: e.target.checked })}
            className="accent-forest"
          />
          Razorpay Payments Enabled
        </label>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={form.codGloballyEnabled}
            onChange={(e) => setForm({ ...form, codGloballyEnabled: e.target.checked })}
            className="accent-forest"
          />
          Cash on Delivery Enabled (for eligible pincodes)
        </label>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-forest hover:bg-forest-600 text-white px-6 py-3 text-sm font-semibold transition-colors"
        >
          <Save className="h-4 w-4" />
          Save Settings
        </button>
      </div>
    </form>
  );
}
