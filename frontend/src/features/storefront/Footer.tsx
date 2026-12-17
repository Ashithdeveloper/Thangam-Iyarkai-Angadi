'use client';

import Link from 'next/link';
import { Leaf, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function Footer() {
  const { settings } = useStore();

  return (
    <footer className="bg-sage-light border-t border-sage-medium mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-forest text-white flex items-center justify-center">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <span className="font-serif text-lg font-bold text-forest block leading-none">
                  {settings.storeName}
                </span>
                <span className="text-[11px] text-ink-muted">{settings.tagline}</span>
              </div>
            </Link>
            <p className="text-sm text-ink-muted leading-relaxed">
              Thoughtfully sourced traditional Indian natural sweeteners, cold-ground
              powders, and wild forest foods — delivered fresh from trusted farm collectives.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-semibold text-sm text-ink mb-3">Shop Categories</h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link href="/shop?category=karupatti" className="hover:text-forest transition-colors">
                  Karupatti (Palm Jaggery)
                </Link>
              </li>
              <li>
                <Link href="/shop?category=manakakand" className="hover:text-forest transition-colors">
                  Manakakand
                </Link>
              </li>
              <li>
                <Link href="/shop?category=natural-powders" className="hover:text-forest transition-colors">
                  Natural Powders
                </Link>
              </li>
              <li>
                <Link href="/shop?category=health-foods" className="hover:text-forest transition-colors">
                  Health Foods
                </Link>
              </li>
              <li>
                <Link href="/shop?category=herbal-products" className="hover:text-forest transition-colors">
                  Herbal Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-semibold text-sm text-ink mb-3">Customer Care</h3>
            <ul className="space-y-2 text-sm text-ink-muted">
              <li>
                <Link href="/account" className="hover:text-forest transition-colors">
                  My Account & Orders
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-forest transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-forest transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-forest transition-colors">
                  Our Farm Sourcing
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-forest transition-colors inline-flex items-center gap-1 font-medium text-forest">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2.5 text-sm text-ink-muted">
            <h3 className="font-semibold text-sm text-ink mb-3">Reach Us</h3>
            <p className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-forest shrink-0 mt-0.5" />
              <span>14, Greenways Road, Adyar, Chennai, Tamil Nadu 600020</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-forest shrink-0" />
              <span>{settings.supportPhone}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-forest shrink-0" />
              <span>{settings.supportEmail}</span>
            </p>
            <div className="pt-2 flex flex-wrap gap-1.5">
              <span className="rounded-lg bg-white border border-sage-medium px-2.5 py-1 text-[11px] font-medium text-forest">
                UPI / Razorpay
              </span>
              <span className="rounded-lg bg-white border border-sage-medium px-2.5 py-1 text-[11px] font-medium text-forest">
                Verified COD Pincodes
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-sage-medium/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-subtle">
          <p>© {new Date().getFullYear()} {settings.storeName}. Goodness, grown naturally.</p>
          <p>Prototype UI ready for MongoDB Atlas, Cloudinary & Razorpay integration.</p>
        </div>
      </div>
    </footer>
  );
}
