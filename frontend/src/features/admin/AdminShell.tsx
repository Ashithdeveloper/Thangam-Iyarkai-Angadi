'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Boxes,
  ExternalLink,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  Leaf,
  MapPin,
  Menu,
  Package,
  Settings,
  ShoppingBag,
  Tag,
  Truck,
  Users,
  X,
} from 'lucide-react';

const ADMIN_NAV = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: FolderTree },
  { href: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/shipping', label: 'Shipping Rates', icon: Truck },
  { href: '/admin/cod', label: 'COD Eligibility', icon: MapPin },
  { href: '/admin/coupons', label: 'Coupons', icon: Tag },
  { href: '/admin/banners', label: 'Banners', icon: ImageIcon },
  { href: '/admin/settings', label: 'Store Settings', icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-sage-medium/70 flex items-center justify-between">
        <Link href="/admin" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-forest text-white flex items-center justify-center">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <span className="font-serif text-lg font-bold text-forest block leading-none">
              NatureCart
            </span>
            <span className="text-[11px] font-semibold text-leaf uppercase tracking-wider">
              Admin Console
            </span>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-ink-muted hover:bg-sage-light"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Admin navigation">
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-forest text-white shadow-soft'
                  : 'text-ink-muted hover:bg-sage-light hover:text-forest'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sage-medium/70">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 w-full rounded-xl bg-mint hover:bg-sage text-forest font-semibold py-2.5 px-3 text-xs transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View Customer Storefront
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-white border-r border-sage-medium/80 shrink-0 sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-forest-900/30 backdrop-blur-xs"
          />
          <aside className="relative z-10 w-64 bg-white h-full shadow-card-hover">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-sage-medium/70 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-xl text-ink hover:bg-sage-light"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-leaf">
                Store Operations
              </p>
              <p className="text-sm font-semibold text-ink">
                {ADMIN_NAV.find((n) =>
                  n.href === '/admin' ? pathname === '/admin' : pathname.startsWith(n.href)
                )?.label ?? 'Dashboard'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-forest">
              Prototype Mode (Mock Data)
            </span>
            <div className="h-9 w-9 rounded-full bg-forest text-white flex items-center justify-center text-xs font-bold">
              AD
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
