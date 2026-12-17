'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { PincodeRule } from '@/types/store';
import { Modal } from '@/components/ui/Modal';

export function ShippingCodManager({ mode }: { mode: 'shipping' | 'cod' }) {
  const { pincodeRules, upsertPincodeRule, deletePincodeRule, settings, updateSettings } =
    useStore();
  const [modalOpen, setModalOpen] = useState(false);

  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [shippingCharge, setShippingCharge] = useState(45);
  const [freeShippingAbove, setFreeShippingAbove] = useState(499);
  const [estimatedDays, setEstimatedDays] = useState('2-3 business days');
  const [codEligible, setCodEligible] = useState(true);

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    const rule: PincodeRule = {
      id: `pin-${Date.now()}`,
      pincode: pincode.trim(),
      city: city.trim(),
      state: stateName.trim(),
      shippingCharge: Number(shippingCharge),
      freeShippingAbove: Number(freeShippingAbove),
      estimatedDays,
      codEligible,
      isServiceable: true,
    };
    upsertPincodeRule(rule);
    setPincode('');
    setCity('');
    setStateName('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-sage-medium p-5 shadow-soft">
        <div>
          <h2 className="font-serif text-xl font-bold text-ink">
            {mode === 'cod'
              ? 'COD Eligibility by Pincode'
              : 'Location & Pincode Shipping Rates'}
          </h2>
          <p className="text-xs text-ink-muted mt-0.5">
            {mode === 'cod'
              ? 'Checkout dynamically offers Cash on Delivery only when the customer’s pincode is enabled here.'
              : 'Configure per-pincode delivery charges, free-shipping thresholds, and estimated transit times.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {mode === 'cod' && (
            <label className="inline-flex items-center gap-2 rounded-xl bg-sage-light px-3.5 py-2 text-xs font-semibold text-forest cursor-pointer">
              <input
                type="checkbox"
                checked={settings.codGloballyEnabled}
                onChange={(e) =>
                  updateSettings({ ...settings, codGloballyEnabled: e.target.checked })
                }
                className="accent-forest"
              />
              Global COD Active
            </label>
          )}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-forest text-white px-4 py-2.5 text-xs font-semibold hover:bg-forest-600"
          >
            <Plus className="h-4 w-4" />
            Add Pincode Rule
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-white border border-sage-medium shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-sage-light/70 border-b border-sage-medium text-xs text-ink-subtle uppercase">
                <th className="py-3.5 px-4">Pincode</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Shipping</th>
                <th className="py-3.5 px-4">Free Above</th>
                <th className="py-3.5 px-4">Transit</th>
                <th className="py-3.5 px-4">COD Eligible</th>
                <th className="py-3.5 px-4">Serviceable</th>
                <th className="py-3.5 px-4 text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-light">
              {pincodeRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-cream/40">
                  <td className="py-3 px-4 font-mono font-bold text-forest">{rule.pincode}</td>
                  <td className="py-3 px-4">
                    {rule.city}, {rule.state}
                  </td>
                  <td className="py-3 px-4 font-semibold">{formatINR(rule.shippingCharge)}</td>
                  <td className="py-3 px-4 text-ink-muted">{formatINR(rule.freeShippingAbove)}</td>
                  <td className="py-3 px-4 text-xs text-ink-muted">{rule.estimatedDays}</td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() =>
                        upsertPincodeRule({ ...rule, codEligible: !rule.codEligible })
                      }
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        rule.codEligible
                          ? 'bg-mint text-forest'
                          : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {rule.codEligible ? 'COD Enabled' : 'Prepaid Only'}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() =>
                        upsertPincodeRule({ ...rule, isServiceable: !rule.isServiceable })
                      }
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        rule.isServiceable
                          ? 'bg-emerald-50 text-emerald-800'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {rule.isServiceable ? 'Active' : 'Paused'}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => deletePincodeRule(rule.id)}
                      aria-label={`Delete ${rule.pincode}`}
                      className="p-1.5 text-ink-subtle hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Pincode Delivery & COD Rule"
      >
        <form onSubmit={handleAddRule} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                6-Digit Pincode *
              </label>
              <input
                type="text"
                maxLength={6}
                required
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">City *</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">State *</label>
              <input
                type="text"
                required
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                Shipping (₹)
              </label>
              <input
                type="number"
                value={shippingCharge}
                onChange={(e) => setShippingCharge(Number(e.target.value))}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                Free Above (₹)
              </label>
              <input
                type="number"
                value={freeShippingAbove}
                onChange={(e) => setFreeShippingAbove(Number(e.target.value))}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">
              Estimated Delivery Window
            </label>
            <input
              type="text"
              value={estimatedDays}
              onChange={(e) => setEstimatedDays(e.target.value)}
              className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={codEligible}
              onChange={(e) => setCodEligible(e.target.checked)}
              className="accent-forest"
            />
            Enable Cash on Delivery (COD) for this pincode
          </label>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-sage-medium px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-forest text-white px-5 py-2 text-xs font-semibold"
            >
              Save Pincode Rule
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
