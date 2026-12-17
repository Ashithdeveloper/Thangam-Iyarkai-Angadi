'use client';

import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export default function ContactPage() {
  const { settings, pushToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    pushToast('Message received!', 'Our customer care team will reply within 24 hours.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
          We&apos;d Love to Hear From You
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink mt-1">
          Contact NatureCart
        </h1>
        <p className="text-sm text-ink-muted mt-2">
          Questions about bulk orders, pincode COD availability, or farm sourcing? Write to us.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 rounded-3xl bg-sage-light border border-sage-medium p-8 space-y-6">
          <h2 className="font-serif text-2xl font-bold text-forest">Store &amp; Support</h2>
          <div className="space-y-4 text-sm text-ink-muted">
            <p className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-forest shrink-0 mt-0.5" />
              <span>14, Greenways Road, Adyar, Chennai, Tamil Nadu 600020</span>
            </p>
            <p className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-forest shrink-0" />
              <span>{settings.supportPhone} (Mon–Sat, 9 AM – 6 PM IST)</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-forest shrink-0" />
              <span>{settings.supportEmail}</span>
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl bg-white border border-sage-medium p-8 shadow-card space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">Message</label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-forest hover:bg-forest-600 text-white px-6 py-3 text-sm font-semibold transition-colors"
          >
            <Send className="h-4 w-4" />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
