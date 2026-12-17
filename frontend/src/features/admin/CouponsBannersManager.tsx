'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { Modal } from '@/components/ui/Modal';

export function CouponsManager() {
  const { coupons, upsertCoupon, deleteCoupon } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [discountType, setDiscountType] = useState<'percentage' | 'flat'>('percentage');
  const [discountValue, setDiscountValue] = useState(10);
  const [minOrderValue, setMinOrderValue] = useState(499);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    upsertCoupon({
      id: `cpn-${Date.now()}`,
      code: code.trim().toUpperCase(),
      description,
      discountType,
      discountValue: Number(discountValue),
      minOrderValue: Number(minOrderValue),
      isActive: true,
      usageCount: 0,
      expiresAt: '2027-12-31',
    });
    setCode('');
    setDescription('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-ink-muted">
          Create and toggle promotional discount codes for checkout.
        </p>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-forest text-white px-4 py-2.5 text-xs font-semibold"
        >
          <Plus className="h-4 w-4" />
          New Coupon
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-base text-forest bg-mint px-3 py-1 rounded-lg">
                {c.code}
              </span>
              <button
                type="button"
                onClick={() => upsertCoupon({ ...c, isActive: !c.isActive })}
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  c.isActive ? 'bg-emerald-50 text-emerald-800' : 'bg-sage-light text-ink-muted'
                }`}
              >
                {c.isActive ? 'Active' : 'Inactive'}
              </button>
            </div>
            <p className="text-xs text-ink-muted">{c.description}</p>
            <div className="text-xs text-ink-subtle flex justify-between pt-2 border-t border-sage-light">
              <span>Min order: {formatINR(c.minOrderValue)}</span>
              <span>Used: {c.usageCount}×</span>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => deleteCoupon(c.id)}
                className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create Coupon">
        <form onSubmit={handleSave} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Coupon Code (e.g. HARVEST15)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm uppercase"
          />
          <input
            type="text"
            required
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-3 gap-3">
            <select
              value={discountType}
              onChange={(e) => setDiscountType(e.target.value as 'percentage' | 'flat')}
              className="rounded-xl border border-sage-medium px-3 py-2 text-sm"
            >
              <option value="percentage">% Off</option>
              <option value="flat">Flat ₹ Off</option>
            </select>
            <input
              type="number"
              value={discountValue}
              onChange={(e) => setDiscountValue(Number(e.target.value))}
              className="rounded-xl border border-sage-medium px-3 py-2 text-sm"
            />
            <input
              type="number"
              value={minOrderValue}
              onChange={(e) => setMinOrderValue(Number(e.target.value))}
              className="rounded-xl border border-sage-medium px-3 py-2 text-sm"
            />
          </div>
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
              Save Coupon
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function BannersManager() {
  const { banners, upsertBanner, deleteBanner } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [eyebrow, setEyebrow] = useState('Pure • Traditional • Natural');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [image, setImage] = useState('/images/hero-naturecart.jpg');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    upsertBanner({
      id: `ban-${Date.now()}`,
      eyebrow,
      title,
      subtitle,
      ctaLabel: 'Shop Now',
      ctaHref: '/shop',
      image,
      isActive: true,
    });
    setTitle('');
    setSubtitle('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-ink-muted">
          Manage hero banners shown on the customer homepage carousel.
        </p>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-forest text-white px-4 py-2.5 text-xs font-semibold"
        >
          <Plus className="h-4 w-4" />
          Add Banner
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.map((b) => (
          <div
            key={b.id}
            className="rounded-2xl bg-white border border-sage-medium overflow-hidden shadow-soft flex flex-col"
          >
            <img src={b.image} alt={b.title} className="h-44 w-full object-cover" />
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-leaf uppercase">{b.eyebrow}</p>
                <h3 className="font-serif text-lg font-bold text-ink mt-0.5">{b.title}</h3>
                <p className="text-xs text-ink-muted mt-1">{b.subtitle}</p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-sage-light">
                <button
                  type="button"
                  onClick={() => upsertBanner({ ...b, isActive: !b.isActive })}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    b.isActive ? 'bg-mint text-forest' : 'bg-sage-light text-ink-muted'
                  }`}
                >
                  {b.isActive ? 'Active on Home' : 'Hidden'}
                </button>
                <button
                  type="button"
                  onClick={() => deleteBanner(b.id)}
                  className="text-xs text-rose-600 hover:underline inline-flex items-center gap-1"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Hero Banner">
        <form onSubmit={handleSave} className="space-y-4">
          <input
            type="text"
            value={eyebrow}
            onChange={(e) => setEyebrow(e.target.value)}
            placeholder="Eyebrow tag"
            className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Banner Headline *"
            className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
          />
          <textarea
            rows={2}
            required
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Banner Subtitle *"
            className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Image path"
            className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
          />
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
              Save Banner
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
