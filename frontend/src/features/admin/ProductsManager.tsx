'use client';

import React, { useState } from 'react';
import { Edit3, Plus, Search, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { Product } from '@/types/store';
import { Modal } from '@/components/ui/Modal';

export function ProductsManager() {
  const { products, categories, upsertProduct, deleteProduct } = useStore();
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? 'cat-karupatti');
  const [origin, setOrigin] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('/images/karupatti.jpg');
  const [variantLabel, setVariantLabel] = useState('500 g');
  const [price, setPrice] = useState(220);
  const [stock, setStock] = useState(30);
  const [status, setStatus] = useState<Product['status']>('active');

  const openCreate = () => {
    setEditing(null);
    setName('');
    setSubtitle('');
    setCategoryId(categories[0]?.id ?? 'cat-karupatti');
    setOrigin('Tamil Nadu, India');
    setDescription('');
    setImage('/images/karupatti.jpg');
    setVariantLabel('500 g');
    setPrice(220);
    setStock(30);
    setStatus('active');
    setModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setName(p.name);
    setSubtitle(p.subtitle);
    setCategoryId(p.categoryId);
    setOrigin(p.origin);
    setDescription(p.description);
    setImage(p.images[0] ?? '/images/karupatti.jpg');
    setVariantLabel(p.variants[0]?.label ?? '500 g');
    setPrice(p.variants[0]?.price ?? 200);
    setStock(p.variants[0]?.stock ?? 20);
    setStatus(p.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = categories.find((c) => c.id === categoryId);
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const payload: Product = editing
      ? {
          ...editing,
          name,
          subtitle,
          categoryId,
          categoryName: cat?.name ?? editing.categoryName,
          origin,
          description,
          images: [image, ...editing.images.slice(1)],
          status,
          variants: editing.variants.map((v, idx) =>
            idx === 0 ? { ...v, label: variantLabel, price: Number(price), stock: Number(stock) } : v
          ),
        }
      : {
          id: `prod-${Date.now()}`,
          slug: `${slug}-${Date.now().toString().slice(-4)}`,
          name,
          subtitle,
          categoryId,
          categoryName: cat?.name ?? 'Natural Products',
          origin,
          description: description || 'Pure traditional natural product sourced from Indian farms.',
          highlights: ['100% Natural & Unrefined', 'Zero preservatives or chemicals'],
          images: [image],
          variants: [
            {
              id: `v-${Date.now()}`,
              label: variantLabel,
              weightGrams: 500,
              price: Number(price),
              sku: `NC-${Date.now().toString().slice(-5)}`,
              stock: Number(stock),
            },
          ],
          rating: 4.8,
          reviewCount: 0,
          isFeatured: true,
          isBestSeller: false,
          tags: ['New Harvest'],
          status,
        };

    upsertProduct(payload);
    setModalOpen(false);
  };

  const filtered = products.filter((p) =>
    `${p.name} ${p.categoryName}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="h-4 w-4 text-ink-subtle absolute left-3.5 top-3" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-sage-medium bg-white pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-forest"
          />
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-forest hover:bg-forest-600 text-white px-5 py-2.5 text-sm font-semibold shadow-soft"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      <div className="rounded-2xl bg-white border border-sage-medium shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-sage-light/70 border-b border-sage-medium text-xs text-ink-subtle uppercase">
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Base Price</th>
                <th className="py-3.5 px-4">Total Stock</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sage-light">
              {filtered.map((p) => {
                const totalStock = p.variants.reduce((s, v) => s + v.stock, 0);
                return (
                  <tr key={p.id} className="hover:bg-cream/40">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="h-11 w-12 rounded-xl object-cover border border-sage-light"
                        />
                        <div>
                          <p className="font-semibold text-ink">{p.name}</p>
                          <p className="text-xs text-ink-subtle">{p.origin}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-ink-muted">{p.categoryName}</td>
                    <td className="py-3.5 px-4 font-semibold text-forest">
                      {formatINR(p.variants[0]?.price ?? 0)}
                    </td>
                    <td className="py-3.5 px-4">{totalStock} units</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          p.status === 'active'
                            ? 'bg-mint text-forest'
                            : p.status === 'draft'
                              ? 'bg-sage-light text-ink-muted'
                              : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        aria-label={`Edit ${p.name}`}
                        className="p-2 rounded-lg text-ink-muted hover:text-forest hover:bg-sage-light"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="p-2 rounded-lg text-ink-muted hover:text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Product' : 'Add New Product'}
        subtitle="Changes update the customer storefront immediately."
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Product Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Category *</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Subtitle</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Origin</label>
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Pack Label</label>
              <input
                type="text"
                value={variantLabel}
                onChange={(e) => setVariantLabel(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Price (₹)</label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Stock</label>
              <input
                type="number"
                required
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Image Path</label>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Product['status'])}
                className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
              >
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-sage-medium px-4 py-2 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-forest text-white px-5 py-2 text-xs font-semibold hover:bg-forest-600"
            >
              {editing ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
