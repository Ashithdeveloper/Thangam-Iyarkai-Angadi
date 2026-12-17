'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  LogOut,
  MapPin,
  Package,
  Plus,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatDate, formatINR, ORDER_STATUS_META } from '@/lib/format';
import { EmptyState } from '@/components/ui/StateFeedback';

export default function AccountPage() {
  const {
    user,
    orders,
    loginMock,
    registerMock,
    logoutMock,
    updateProfile,
    addAddress,
    deleteAddress,
  } = useStore();

  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [loginEmail, setLoginEmail] = useState('kavitha.s@example.in');
  const [loginPassword, setLoginPassword] = useState('••••••••');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile'>('orders');
  const [editName, setEditName] = useState(user?.name ?? '');
  const [editPhone, setEditPhone] = useState(user?.phone ?? '');

  // New Address Form
  const [showAddrForm, setShowAddrForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState('Home');
  const [addrLine1, setAddrLine1] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrState, setAddrState] = useState('');
  const [addrPincode, setAddrPincode] = useState('');

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-sage-medium p-8 shadow-card">
          <div className="text-center mb-6">
            <h1 className="font-serif text-3xl font-bold text-ink">
              {authTab === 'login' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-xs text-ink-muted mt-1">
              Demo UI authentication — ready for JWT / NextAuth integration.
            </p>
          </div>

          <div className="grid grid-cols-2 rounded-xl bg-sage-light p-1 mb-6">
            <button
              type="button"
              onClick={() => setAuthTab('login')}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                authTab === 'login' ? 'bg-white text-forest shadow-soft' : 'text-ink-muted'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthTab('register')}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                authTab === 'register' ? 'bg-white text-forest shadow-soft' : 'text-ink-muted'
              }`}
            >
              Register
            </button>
          </div>

          {authTab === 'login' ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                loginMock(loginEmail);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-forest hover:bg-forest-600 text-white py-3 text-sm font-semibold transition-colors"
              >
                Sign In (Demo)
              </button>
            </form>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                registerMock({ name: regName, email: regEmail, phone: regPhone });
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-forest hover:bg-forest-600 text-white py-3 text-sm font-semibold transition-colors"
              >
                Create Account (Demo)
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) => o.customerId === user.id || o.customerEmail === user.email
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="rounded-3xl bg-white border border-sage-medium p-6 sm:p-8 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-mint text-forest flex items-center justify-center font-serif text-2xl font-bold">
            {user.name.charAt(0)}
          </div>
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
              {user.name}
            </h1>
            <p className="text-sm text-ink-muted">
              {user.email} • {user.phone}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={logoutMock}
          className="inline-flex items-center gap-2 rounded-xl border border-sage-medium px-4 py-2 text-xs font-semibold text-ink-muted hover:text-rose-700 hover:border-rose-200 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'orders', label: 'Order History', icon: Package },
          { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
          { id: 'profile', label: 'Profile Settings', icon: UserIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-forest text-white shadow-soft'
                  : 'bg-white border border-sage-medium text-ink-muted hover:text-forest'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {userOrders.length === 0 ? (
            <EmptyState
              title="No orders yet"
              description="Once you place an order, you can track its status and details here."
              actionLabel="Start Shopping"
              actionHref="/shop"
            />
          ) : (
            userOrders.map((order) => {
              const meta = ORDER_STATUS_META[order.orderStatus];
              return (
                <div
                  key={order.id}
                  className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-sage-light">
                    <div>
                      <p className="text-sm font-bold text-ink">{order.orderNumber}</p>
                      <p className="text-xs text-ink-muted">
                        Placed on {formatDate(order.createdAt)} •{' '}
                        {order.paymentMethod === 'razorpay' ? 'Razorpay' : 'COD'}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${meta.badgeClass}`}
                      >
                        {meta.label}
                      </span>
                      <span className="text-base font-bold text-forest">
                        {formatINR(order.total)}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm">
                        <img
                          src={item.image}
                          alt={item.productName}
                          className="h-12 w-14 rounded-xl object-cover border border-sage-light"
                        />
                        <div>
                          <p className="font-medium text-ink">{item.productName}</p>
                          <p className="text-xs text-ink-muted">
                            {item.variantLabel} × {item.quantity} • {formatINR(item.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {activeTab === 'addresses' && (
        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <h2 className="font-serif text-xl font-bold text-ink">Saved Addresses</h2>
            <button
              type="button"
              onClick={() => setShowAddrForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-forest text-white px-4 py-2 text-xs font-semibold hover:bg-forest-600"
            >
              <Plus className="h-4 w-4" />
              Add Address
            </button>
          </div>

          {showAddrForm && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addAddress({
                  label: addrLabel,
                  fullName: user.name,
                  phone: user.phone,
                  line1: addrLine1,
                  city: addrCity,
                  state: addrState,
                  pincode: addrPincode,
                  isDefault: user.addresses.length === 0,
                });
                setAddrLine1('');
                setAddrCity('');
                setAddrState('');
                setAddrPincode('');
                setShowAddrForm(false);
              }}
              className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Label (e.g. Home, Office)"
                value={addrLabel}
                onChange={(e) => setAddrLabel(e.target.value)}
                className="rounded-xl border border-sage-medium px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                required
                maxLength={6}
                placeholder="6-digit Pincode"
                value={addrPincode}
                onChange={(e) => setAddrPincode(e.target.value.replace(/\D/g, ''))}
                className="rounded-xl border border-sage-medium px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Address Line 1"
                value={addrLine1}
                onChange={(e) => setAddrLine1(e.target.value)}
                className="sm:col-span-2 rounded-xl border border-sage-medium px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="City"
                value={addrCity}
                onChange={(e) => setAddrCity(e.target.value)}
                className="rounded-xl border border-sage-medium px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="State"
                value={addrState}
                onChange={(e) => setAddrState(e.target.value)}
                className="rounded-xl border border-sage-medium px-3.5 py-2 text-sm"
              />
              <div className="sm:col-span-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddrForm(false)}
                  className="rounded-xl border border-sage-medium px-4 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-forest text-white px-5 py-2 text-xs font-semibold"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft flex justify-between gap-4"
              >
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-ink">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-semibold text-forest">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-ink-muted">{addr.line1}</p>
                  <p className="text-ink-muted">
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="text-xs text-ink-subtle">{addr.phone}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteAddress(addr.id)}
                  aria-label="Delete address"
                  className="text-ink-subtle hover:text-rose-600 self-start p-1.5"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateProfile({ name: editName || user.name, phone: editPhone || user.phone });
          }}
          className="rounded-2xl bg-white border border-sage-medium p-6 shadow-soft max-w-lg space-y-4"
        >
          <h2 className="font-serif text-xl font-bold text-ink">Profile Details</h2>
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">Full Name</label>
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink-muted mb-1">Phone</label>
            <input
              type="tel"
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm"
            />
          </div>
          <div className="flex items-center justify-between pt-2">
            <Link href="/admin" className="text-xs font-semibold text-leaf hover:text-forest">
              Open Admin Dashboard →
            </Link>
            <button
              type="submit"
              className="rounded-xl bg-forest text-white px-5 py-2.5 text-sm font-semibold hover:bg-forest-600"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
