'use client';

import React, { useState } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Category } from '@/types/store';
import { Modal } from '@/components/ui/Modal';

export function CategoriesManager() {
  const { categories, upsertCategory, deleteCategory } = useStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('/images/karupatti.jpg');
  const [isActive, setIsActive] = useState(true);

  const openModal = (cat?: Category) => {
    if (cat) {
      setEditing(cat);
      setName(cat.name);
      setDescription(cat.description);
      setImage(cat.image);
      setIsActive(cat.isActive);
    } else {
      setEditing(null);
      setName('');
      setDescription('');
      setImage('/images/karupatti.jpg');
      setIsActive(true);
    }
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    upsertCategory({
      id: editing?.id ?? `cat-${Date.now()}`,
      slug: editing?.slug ?? slug,
      name,
      description,
      image,
      productCount: editing?.productCount ?? 0,
      isActive,
    });
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-sm text-ink-muted">
          Organize storefront categories displayed on the homepage and shop filters.
        </p>
        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 rounded-xl bg-forest text-white px-4 py-2.5 text-sm font-semibold"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft flex flex-col justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <img
                src={cat.image}
                alt={cat.name}
                className="h-16 w-16 rounded-xl object-cover border border-sage-light shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-base text-ink truncate">{cat.name}</h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      cat.isActive ? 'bg-mint text-forest' : 'bg-sage-light text-ink-muted'
                    }`}
                  >
                    {cat.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <p className="text-xs text-ink-muted mt-1 line-clamp-2">{cat.description}</p>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-sage-light">
              <button
                type="button"
                onClick={() => openModal(cat)}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-forest hover:bg-sage-light"
              >
                <Edit3 className="h-3.5 w-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => deleteCategory(cat.id)}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'New Category'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">Image Path</label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full rounded-xl border border-sage-medium px-3 py-2 text-sm"
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="accent-forest"
            />
            Visible on storefront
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
              Save Category
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
