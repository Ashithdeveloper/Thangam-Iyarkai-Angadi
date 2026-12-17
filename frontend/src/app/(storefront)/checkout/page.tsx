'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Tag,
  Truck,
  UserCheck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatINR } from '@/lib/format';
import { evaluatePincode } from '@/lib/pincode';
import { Order, PaymentMethod } from '@/types/store';
import { EmptyState, StatusBanner } from '@/components/ui/StateFeedback';

export default function CheckoutPage() {
  const {
    cart,
    products,
    cartSubtotal,
    user,
    pincodeRules,
    coupons,
    settings,
    placeOrder,
    pushToast,
  } = useStore();

  const defaultAddr = user?.addresses.find((a) => a.isDefault) ?? user?.addresses[0];

  const [checkoutMode, setCheckoutMode] = useState<'account' | 'guest'>(
    user ? 'account' : 'guest'
  );
  const [fullName, setFullName] = useState(defaultAddr?.fullName ?? user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(defaultAddr?.phone ?? user?.phone ?? '');
  const [line1, setLine1] = useState(defaultAddr?.line1 ?? '');
  const [line2, setLine2] = useState(defaultAddr?.line2 ?? '');
  const [city, setCity] = useState(defaultAddr?.city ?? '');
  const [stateName, setStateName] = useState(defaultAddr?.state ?? '');
  const [pincode, setPincode] = useState(defaultAddr?.pincode ?? '600020');

  const [couponInput, setCouponInput] = useState('');
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const pincodeCheck = useMemo(
    () => evaluatePincode(pincode, cartSubtotal, pincodeRules, settings),
    [pincode, cartSubtotal, pincodeRules, settings]
  );

  // If COD becomes ineligible when pincode changes, auto-switch to Razorpay
  const effectivePaymentMethod: PaymentMethod =
    paymentMethod === 'cod' && !pincodeCheck.codEligible ? 'razorpay' : paymentMethod;

  const appliedCoupon = coupons.find(
    (c) => c.code === appliedCouponCode && c.isActive
  );

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || cartSubtotal < appliedCoupon.minOrderValue) return 0;
    if (appliedCoupon.discountType === 'flat') return appliedCoupon.discountValue;
    const pct = Math.round((cartSubtotal * appliedCoupon.discountValue) / 100);
    return appliedCoupon.maxDiscount
      ? Math.min(pct, appliedCoupon.maxDiscount)
      : pct;
  }, [appliedCoupon, cartSubtotal]);

  const finalTotal = Math.max(
    0,
    cartSubtotal - discountAmount + (pincodeCheck.isServiceable ? pincodeCheck.shippingCharge : 0)
  );

  const handleSelectSavedAddress = (addrId: string) => {
    const addr = user?.addresses.find((a) => a.id === addrId);
    if (!addr) return;
    setFullName(addr.fullName);
    setPhone(addr.phone);
    setLine1(addr.line1);
    setLine2(addr.line2 ?? '');
    setCity(addr.city);
    setStateName(addr.state);
    setPincode(addr.pincode);
  };

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    const found = coupons.find((c) => c.code === code && c.isActive);
    if (!found) {
      pushToast('Invalid coupon', 'Please check the code and try again.', 'error');
      return;
    }
    if (cartSubtotal < found.minOrderValue) {
      pushToast(
        'Minimum order not met',
        `Add ${formatINR(found.minOrderValue - cartSubtotal)} more to use ${found.code}.`,
        'error'
      );
      return;
    }
    setAppliedCouponCode(found.code);
    pushToast('Coupon applied!', `${found.code} — ${found.description}`);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!fullName.trim() || !email.trim() || !phone.trim() || !line1.trim() || !city.trim() || !stateName.trim()) {
      setFormError('Please fill in all required shipping contact and address fields.');
      return;
    }
    if (!pincodeCheck.isValidFormat || !pincodeCheck.isServiceable) {
      setFormError(pincodeCheck.message);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const itemsSnapshot = cart
        .map((item) => {
          const p = products.find((prod) => prod.id === item.productId);
          const v = p?.variants.find((variant) => variant.id === item.variantId);
          if (!p || !v) return null;
          return {
            productId: p.id,
            productName: p.name,
            variantLabel: v.label,
            price: v.price,
            quantity: item.quantity,
            image: p.images[0],
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

      const created = placeOrder({
        customerId: checkoutMode === 'account' && user ? user.id : undefined,
        customerName: fullName.trim(),
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        isGuest: checkoutMode === 'guest' || !user,
        items: itemsSnapshot,
        subtotal: cartSubtotal,
        discount: discountAmount,
        shippingCharge: pincodeCheck.shippingCharge,
        total: finalTotal,
        paymentMethod: effectivePaymentMethod,
        paymentStatus: effectivePaymentMethod === 'razorpay' ? 'paid' : 'pending_cod',
        orderStatus: 'confirmed',
        couponCode: appliedCoupon?.code,
        shippingAddress: {
          fullName: fullName.trim(),
          phone: phone.trim(),
          line1: line1.trim(),
          line2: line2.trim() || undefined,
          city: city.trim(),
          state: stateName.trim(),
          pincode: pincode.trim(),
        },
      });
      setConfirmedOrder(created);
      setIsSubmitting(false);
    }, 650);
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="rounded-3xl bg-white border border-sage-medium p-8 sm:p-10 shadow-card text-center space-y-5">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-mint text-forest flex items-center justify-center">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-leaf">
              Prototype Order Confirmed
            </p>
            <h1 className="font-serif text-3xl font-bold text-ink mt-1">
              Thank you, {confirmedOrder.customerName}!
            </h1>
            <p className="text-sm text-ink-muted mt-1">
              Order Number:{' '}
              <span className="font-bold text-forest">{confirmedOrder.orderNumber}</span>
            </p>
          </div>

          <div className="rounded-2xl bg-sage-light/70 border border-sage-medium p-4 text-left text-sm space-y-1.5">
            <p>
              <span className="text-ink-muted">Payment Method:</span>{' '}
              <span className="font-semibold text-ink">
                {confirmedOrder.paymentMethod === 'razorpay'
                  ? 'Razorpay (UPI / Card — Simulated)'
                  : 'Cash on Delivery (COD)'}
              </span>
            </p>
            <p>
              <span className="text-ink-muted">Shipping To:</span>{' '}
              <span className="font-medium text-ink">
                {confirmedOrder.shippingAddress.line1}, {confirmedOrder.shippingAddress.city} -{' '}
                {confirmedOrder.shippingAddress.pincode}
              </span>
            </p>
            <p>
              <span className="text-ink-muted">Total Amount:</span>{' '}
              <span className="font-bold text-forest">{formatINR(confirmedOrder.total)}</span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/account"
              className="rounded-xl bg-forest text-white px-6 py-3 text-sm font-semibold hover:bg-forest-600 transition-colors"
            >
              View Order History
            </Link>
            <Link
              href="/shop"
              className="rounded-xl border border-sage-medium bg-white text-ink px-6 py-3 text-sm font-semibold hover:bg-sage-light transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="No items to checkout"
          description="Add some natural products to your cart before checking out."
          actionLabel="Browse Shop"
          actionHref="/shop"
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-ink">
          Secure Checkout
        </h1>
        <p className="text-sm text-ink-muted mt-1">
          Demo UI checkout — COD is dynamically enabled only for admin-configured eligible pincodes.
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Customer, Address, Payment */}
        <div className="lg:col-span-7 space-y-6">
          {formError && (
            <StatusBanner tone="error" title="Check your details" message={formError} />
          )}

          {/* Guest vs Logged-in Switch */}
          <div className="rounded-2xl bg-white border border-sage-medium p-5 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <UserCheck className="h-5 w-5 text-forest" />
                <div>
                  <h2 className="text-sm font-semibold text-ink">Checkout Mode</h2>
                  <p className="text-xs text-ink-muted">
                    {user
                      ? `Signed in as ${user.name} (${user.email})`
                      : 'Checking out as a guest'}
                  </p>
                </div>
              </div>
              <div className="flex rounded-xl bg-sage-light p-1">
                <button
                  type="button"
                  disabled={!user}
                  onClick={() => setCheckoutMode('account')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    checkoutMode === 'account' && user
                      ? 'bg-white text-forest shadow-soft'
                      : 'text-ink-muted disabled:opacity-50'
                  }`}
                >
                  Logged-in
                </button>
                <button
                  type="button"
                  onClick={() => setCheckoutMode('guest')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    checkoutMode === 'guest' || !user
                      ? 'bg-white text-forest shadow-soft'
                      : 'text-ink-muted'
                  }`}
                >
                  Guest Checkout
                </button>
              </div>
            </div>

            {checkoutMode === 'account' && user && user.addresses.length > 0 && (
              <div className="mt-4 pt-4 border-t border-sage-light">
                <p className="text-xs font-semibold text-ink-subtle mb-2">
                  Quick-fill from saved addresses:
                </p>
                <div className="flex flex-wrap gap-2">
                  {user.addresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => handleSelectSavedAddress(addr.id)}
                      className="rounded-xl border border-sage-medium bg-cream/70 hover:bg-mint/60 px-3 py-1.5 text-xs font-medium text-ink transition-colors"
                    >
                      {addr.label}: {addr.city} ({addr.pincode})
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Shipping Address & Pincode Validation */}
          <div className="rounded-2xl bg-white border border-sage-medium p-6 shadow-soft space-y-4">
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <MapPin className="h-5 w-5 text-forest" />
              Shipping Address &amp; Pincode Check
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Delivery Pincode * (try 600020 vs 400001)
                </label>
                <input
                  type="text"
                  maxLength={6}
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm font-semibold tracking-wider focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            {/* Pincode Feedback Banner */}
            <div
              className={`rounded-xl border p-3 text-xs flex items-start gap-2.5 ${
                !pincodeCheck.isValidFormat || !pincodeCheck.isServiceable
                  ? 'bg-rose-50 border-rose-200 text-rose-800'
                  : pincodeCheck.codEligible
                    ? 'bg-mint-soft border-forest-200 text-forest'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <Truck className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{pincodeCheck.message}</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-muted mb-1">
                Address Line 1 *
              </label>
              <input
                type="text"
                required
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                placeholder="House / Flat No, Street Name"
                className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={line2}
                  onChange={(e) => setLine2(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full rounded-xl border border-sage-medium px-3.5 py-2.5 text-sm focus:outline-none focus:border-forest"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="rounded-2xl bg-white border border-sage-medium p-6 shadow-soft space-y-4">
            <h2 className="font-serif text-xl font-bold text-ink flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-forest" />
              Payment Method
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label
                className={`cursor-pointer rounded-2xl border p-4 transition-all flex items-start gap-3 ${
                  effectivePaymentMethod === 'razorpay'
                    ? 'border-forest bg-mint-soft shadow-soft'
                    : 'border-sage-medium hover:border-forest/40'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={effectivePaymentMethod === 'razorpay'}
                  onChange={() => setPaymentMethod('razorpay')}
                  className="mt-1 accent-forest"
                />
                <div>
                  <p className="text-sm font-semibold text-ink flex items-center gap-1.5">
                    <CreditCard className="h-4 w-4 text-forest" />
                    Razorpay (UPI / Cards / NetBanking)
                  </p>
                  <p className="text-xs text-ink-muted mt-1">
                    Instant confirmation. Available for all serviceable Indian pincodes.
                  </p>
                </div>
              </label>

              <label
                className={`rounded-2xl border p-4 transition-all flex items-start gap-3 ${
                  !pincodeCheck.codEligible
                    ? 'border-sage-light bg-cream/60 opacity-60 cursor-not-allowed'
                    : effectivePaymentMethod === 'cod'
                      ? 'border-forest bg-mint-soft shadow-soft cursor-pointer'
                      : 'border-sage-medium hover:border-forest/40 cursor-pointer'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  disabled={!pincodeCheck.codEligible}
                  checked={effectivePaymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-forest"
                />
                <div>
                  <p className="text-sm font-semibold text-ink flex items-center gap-1.5">
                    <PackageCheck className="h-4 w-4 text-forest" />
                    Cash on Delivery (COD)
                  </p>
                  <p className="text-xs text-ink-muted mt-1">
                    {pincodeCheck.codEligible
                      ? `Eligible for pincode ${pincode}! Pay cash/UPI on delivery.`
                      : 'Not available for this pincode. Admin-configured COD pincodes only.'}
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Order Summary + Coupon */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl bg-white border border-sage-medium p-6 shadow-card sticky top-24 space-y-5">
            <h2 className="font-serif text-xl font-bold text-ink">Order Summary</h2>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => {
                const p = products.find((prod) => prod.id === item.productId);
                const v = p?.variants.find((variant) => variant.id === item.variantId);
                if (!p || !v) return null;
                return (
                  <div key={`${p.id}-${v.id}`} className="flex items-center gap-3 text-sm">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-12 w-14 rounded-xl object-cover border border-sage-light shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-ink truncate">{p.name}</p>
                      <p className="text-xs text-ink-muted">
                        {v.label} × {item.quantity}
                      </p>
                    </div>
                    <span className="font-semibold text-ink">
                      {formatINR(v.price * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Coupon */}
            <div className="pt-3 border-t border-sage-light">
              <label className="text-xs font-semibold text-ink-muted flex items-center gap-1.5 mb-2">
                <Tag className="h-3.5 w-3.5 text-forest" />
                Have a coupon? (Try NATURE10 or WELCOME50)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 rounded-xl border border-sage-medium px-3 py-2 text-xs uppercase focus:outline-none focus:border-forest"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="rounded-xl bg-sage hover:bg-mint text-forest font-semibold px-4 py-2 text-xs transition-colors"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-2.5 pt-3 border-t border-sage-light text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Items Subtotal</span>
                <span className="font-medium text-ink">{formatINR(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-leaf font-medium">
                  <span>Coupon ({appliedCoupon?.code})</span>
                  <span>-{formatINR(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink-muted">
                <span>Shipping ({pincode || '—'})</span>
                <span className="font-medium text-forest">
                  {pincodeCheck.shippingCharge === 0
                    ? 'FREE'
                    : formatINR(pincodeCheck.shippingCharge)}
                </span>
              </div>
              <div className="pt-3 border-t border-sage-medium flex justify-between text-lg font-bold text-ink">
                <span>Total Payable</span>
                <span className="text-forest">{formatINR(finalTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !pincodeCheck.isServiceable}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-forest hover:bg-forest-600 disabled:bg-sage-muted text-white py-3.5 px-6 text-sm font-semibold shadow-card transition-colors"
            >
              <Lock className="h-4 w-4" />
              {isSubmitting
                ? 'Processing Order...'
                : effectivePaymentMethod === 'razorpay'
                  ? `Pay ${formatINR(finalTotal)} with Razorpay (Demo)`
                  : `Place COD Order • ${formatINR(finalTotal)}`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
