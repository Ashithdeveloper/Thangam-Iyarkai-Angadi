export type WeightUnit = 'g' | 'kg' | 'ml' | 'L';

export interface ProductVariant {
  id: string;
  label: string;
  weightGrams: number;
  price: number;
  compareAtPrice?: number;
  sku: string;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  categoryId: string;
  categoryName: string;
  description: string;
  highlights: string[];
  origin: string;
  images: string[];
  variants: ProductVariant[];
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  tags: string[];
  status: 'active' | 'draft' | 'out_of_stock';
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  isActive: boolean;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin';
  joinedAt: string;
  addresses: Address[];
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'razorpay' | 'cod';
export type PaymentStatus = 'paid' | 'pending_cod' | 'failed';

export interface OrderItemSnapshot {
  productId: string;
  productName: string;
  variantLabel: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  isGuest: boolean;
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  shippingCharge: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  shippingAddress: Omit<Address, 'id' | 'label' | 'isDefault'>;
  couponCode?: string;
  createdAt: string;
}

export interface PincodeRule {
  id: string;
  pincode: string;
  city: string;
  state: string;
  shippingCharge: number;
  freeShippingAbove: number;
  codEligible: boolean;
  estimatedDays: string;
  isServiceable: boolean;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'flat';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  isActive: boolean;
  usageCount: number;
  expiresAt: string;
}

export interface Banner {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  isActive: boolean;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  supportEmail: string;
  supportPhone: string;
  announcementText: string;
  defaultShippingCharge: number;
  freeShippingThreshold: number;
  razorpayEnabled: boolean;
  codGloballyEnabled: boolean;
}

export interface CustomerSummary {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  joinedAt: string;
  status: 'active' | 'vip';
}

export type AdminSection =
  | 'overview'
  | 'products'
  | 'categories'
  | 'inventory'
  | 'orders'
  | 'customers'
  | 'shipping'
  | 'cod'
  | 'coupons'
  | 'banners'
  | 'settings';
