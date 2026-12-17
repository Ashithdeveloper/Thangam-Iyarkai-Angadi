'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Leaf,
  Menu,
  Search,
  ShoppingCart,
  Shield,
  User,
  X,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    cartCount,
    wishlist,
    user,
    searchQuery,
    setSearchQuery,
    settings,
  } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/shop${searchQuery.trim() ? `?q=${encodeURIComponent(searchQuery.trim())}` : ''}`);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-sage-medium/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="h-10 w-10 rounded-xl bg-mint flex items-center justify-center border border-forest-200 group-hover:bg-forest group-hover:text-white text-forest transition-colors">
            <Leaf className="h-5 w-5" />
          </div>
          <div className="leading-none">
            <span className="font-serif text-xl font-bold text-forest tracking-tight block">
              {settings.storeName}
            </span>
            <span className="text-[11px] font-medium text-ink-muted block mt-0.5">
              {settings.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  active ? 'text-forest font-semibold' : 'text-ink-muted hover:text-forest'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-forest"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center relative w-56 xl:w-64"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for natural products..."
              aria-label="Search for natural products"
              className="w-full rounded-full border border-sage-medium bg-cream/70 pl-4 pr-9 py-2 text-xs text-ink placeholder:text-ink-subtle focus:outline-none focus:border-forest focus:bg-white transition-colors"
            />
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-3 text-ink-muted hover:text-forest"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative p-2 rounded-full text-ink-muted hover:text-forest hover:bg-sage-light transition-colors"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 h-4 min-w-[16px] px-1 rounded-full bg-leaf text-white text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            href="/account"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-ink hover:bg-sage-light transition-colors"
          >
            <User className="h-4 w-4 text-forest" />
            <span className="max-w-[90px] truncate">
              {user ? user.name.split(' ')[0] : 'Login'}
            </span>
          </Link>

          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative inline-flex items-center gap-1.5 rounded-full bg-sage-light hover:bg-mint px-3 py-2 text-forest transition-colors"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="text-xs font-bold">{cartCount}</span>
          </Link>

          <Link
            href="/admin"
            title="Admin Dashboard"
            className="hidden xl:inline-flex items-center gap-1 rounded-full border border-sage-medium px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:border-forest hover:text-forest transition-colors"
          >
            <Shield className="h-3.5 w-3.5" />
            Admin
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            className="lg:hidden p-2 rounded-xl text-ink hover:bg-sage-light"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-sage-light bg-white"
          >
            <div className="px-4 py-4 space-y-3">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Karupatti, Sukku, Honey..."
                  className="w-full rounded-xl border border-sage-medium bg-cream/60 pl-4 pr-10 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-3 top-2.5 text-ink-muted"
                >
                  <Search className="h-4 w-4" />
                </button>
              </form>

              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      pathname === link.href
                        ? 'bg-mint text-forest font-semibold'
                        : 'bg-cream/70 text-ink hover:bg-sage-light'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium bg-cream/70 text-ink hover:bg-sage-light"
                >
                  {user ? 'My Account' : 'Login / Register'}
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium bg-sage-light text-forest hover:bg-mint"
                >
                  Admin Panel
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
