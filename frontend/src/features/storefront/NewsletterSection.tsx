'use client';

import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function NewsletterSection() {
  const { pushToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      pushToast('Invalid email', 'Please enter a valid email address.', 'error');
      return;
    }
    pushToast(
      'Subscribed to NatureCart!',
      'Use code WELCOME50 for ₹50 off your next order.'
    );
    setEmail('');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="rounded-3xl bg-forest text-white p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-card-hover relative overflow-hidden">
        <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-leaf/30 blur-2xl" />

        <div className="max-w-xl space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mint">
            <Mail className="h-4 w-4" />
            <span>Harvest Updates & Seasonal Offers</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Get Fresh Harvest Alerts & ₹50 Welcome Credit
          </h2>
          <p className="text-sm text-forest-100">
            Receive seasonal Karupatti harvest dates, immunity recipes, and exclusive
            subscriber offers. No spam, ever.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 relative z-10"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address for newsletter"
            className="w-full sm:w-72 rounded-xl bg-white/95 text-ink px-4 py-3 text-sm placeholder:text-ink-subtle focus:outline-none focus:ring-2 focus:ring-mint"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-mint hover:bg-white text-forest font-semibold px-6 py-3 text-sm transition-colors shrink-0"
          >
            <span>Subscribe</span>
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
