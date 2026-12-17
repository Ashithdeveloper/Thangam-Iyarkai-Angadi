'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Address,
  Banner,
  CartItem,
  Category,
  Coupon,
  CustomerSummary,
  Order,
  OrderStatus,
  PincodeRule,
  Product,
  StoreSettings,
  UserProfile,
} from '@/types/store';
import {
  INITIAL_BANNERS,
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_PINCODE_RULES,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
  INITIAL_USER,
} from '@/data/mockData';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone: 'success' | 'error' | 'info';
}

interface StoreContextValue {
  isHydrated: boolean;
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  wishlist: string[];
  user: UserProfile | null;
  orders: Order[];
  customers: CustomerSummary[];
  pincodeRules: PincodeRule[];
  coupons: Coupon[];
  banners: Banner[];
  settings: StoreSettings;
  toasts: ToastMessage[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  // Toast
  pushToast: (title: string, description?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;

  // Cart & Wishlist
  addToCart: (productId: string, variantId: string, quantity?: number) => void;
  updateCartQty: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  cartCount: number;
  cartSubtotal: number;

  // Auth & Account
  loginMock: (email: string, name?: string) => void;
  registerMock: (payload: { name: string; email: string; phone: string }) => void;
  logoutMock: () => void;
  updateProfile: (payload: { name: string; phone: string }) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;

  // Checkout
  placeOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>) => Order;

  // Admin CRUD
  upsertProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateVariantStock: (productId: string, variantId: string, stock: number) => void;
  upsertCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  upsertPincodeRule: (rule: PincodeRule) => void;
  deletePincodeRule: (id: string) => void;
  upsertCoupon: (coupon: Coupon) => void;
  deleteCoupon: (id: string) => void;
  upsertBanner: (banner: Banner) => void;
  deleteBanner: (id: string) => void;
  updateSettings: (settings: StoreSettings) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = 'naturecart_store_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [cart, setCart] = useState<CartItem[]>([
    { productId: 'prod-karupatti', variantId: 'v-kar-500', quantity: 1 },
  ]);
  const [wishlist, setWishlist] = useState<string[]>(['prod-karupatti', 'prod-sukku-powder']);
  const [user, setUser] = useState<UserProfile | null>(INITIAL_USER);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [customers, setCustomers] = useState<CustomerSummary[]>(INITIAL_CUSTOMERS);
  const [pincodeRules, setPincodeRules] = useState<PincodeRule[]>(INITIAL_PINCODE_RULES);
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [banners, setBanners] = useState<Banner[]>(INITIAL_BANNERS);
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_SETTINGS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.products) setProducts(parsed.products);
        if (parsed.categories) setCategories(parsed.categories);
        if (parsed.cart) setCart(parsed.cart);
        if (parsed.wishlist) setWishlist(parsed.wishlist);
        if (parsed.user !== undefined) setUser(parsed.user);
        if (parsed.orders) setOrders(parsed.orders);
        if (parsed.customers) setCustomers(parsed.customers);
        if (parsed.pincodeRules) setPincodeRules(parsed.pincodeRules);
        if (parsed.coupons) setCoupons(parsed.coupons);
        if (parsed.banners) setBanners(parsed.banners);
        if (parsed.settings) setSettings(parsed.settings);
      }
    } catch {
      // Fallback cleanly to initial mock state
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          products,
          categories,
          cart,
          wishlist,
          user,
          orders,
          customers,
          pincodeRules,
          coupons,
          banners,
          settings,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [
    isHydrated,
    products,
    categories,
    cart,
    wishlist,
    user,
    orders,
    customers,
    pincodeRules,
    coupons,
    banners,
    settings,
  ]);

  const pushToast = (
    title: string,
    description?: string,
    tone: ToastMessage['tone'] = 'success'
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (productId: string, variantId: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.id === variantId);
    if (!product || !variant) return;

    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.variantId === variantId
            ? { ...item, quantity: Math.min(item.quantity + quantity, variant.stock || 99) }
            : item
        );
      }
      return [...prev, { productId, variantId, quantity }];
    });
    pushToast('Added to cart', `${product.name} (${variant.label})`);
  };

  const updateCartQty = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      pushToast(
        exists ? 'Removed from wishlist' : 'Saved to wishlist',
        product?.name,
        'info'
      );
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    const variant = product?.variants.find((v) => v.id === item.variantId);
    return sum + (variant?.price ?? 0) * item.quantity;
  }, 0);

  const loginMock = (email: string, name?: string) => {
    setUser({
      ...INITIAL_USER,
      email,
      name: name || INITIAL_USER.name,
    });
    pushToast('Signed in', `Welcome back, ${name || INITIAL_USER.name}`);
  };

  const registerMock = (payload: { name: string; email: string; phone: string }) => {
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      role: 'customer',
      joinedAt: new Date().toISOString().slice(0, 10),
      addresses: [],
    };
    setUser(newUser);
    pushToast('Account created', `Welcome to NatureCart, ${payload.name}`);
  };

  const logoutMock = () => {
    setUser(null);
    pushToast('Signed out', 'You can still shop and checkout as a guest.', 'info');
  };

  const updateProfile = (payload: { name: string; phone: string }) => {
    setUser((prev) => (prev ? { ...prev, ...payload } : null));
    pushToast('Profile updated');
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    setUser((prev) => {
      if (!prev) return null;
      const next: Address = { ...address, id: `addr-${Date.now()}` };
      const list = address.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.addresses;
      return { ...prev, addresses: [...list, next] };
    });
    pushToast('Address saved');
  };

  const deleteAddress = (id: string) => {
    setUser((prev) =>
      prev ? { ...prev, addresses: prev.addresses.filter((a) => a.id !== id) } : null
    );
    pushToast('Address removed', undefined, 'info');
  };

  const placeOrder = (
    payload: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>
  ): Order => {
    const newOrder: Order = {
      ...payload,
      id: `ord-${Date.now()}`,
      orderNumber: `NC-2026-${Math.floor(1065 + Math.random() * 8900)}`,
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    pushToast('Order placed!', `Order ${newOrder.orderNumber} confirmed.`);
    return newOrder;
  };

  // Admin CRUD actions
  const upsertProduct = (product: Product) => {
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev.map((p) => (p.id === product.id ? product : p)) : [product, ...prev];
    });
    pushToast('Product saved', product.name);
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    pushToast('Product deleted', undefined, 'info');
  };

  const updateVariantStock = (productId: string, variantId: string, stock: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? {
              ...p,
              variants: p.variants.map((v) =>
                v.id === variantId ? { ...v, stock: Math.max(0, stock) } : v
              ),
            }
          : p
      )
    );
    pushToast('Inventory updated');
  };

  const upsertCategory = (category: Category) => {
    setCategories((prev) => {
      const exists = prev.some((c) => c.id === category.id);
      return exists ? prev.map((c) => (c.id === category.id ? category : c)) : [category, ...prev];
    });
    pushToast('Category saved', category.name);
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    pushToast('Category deleted', undefined, 'info');
  };

  const updateOrderStatus = (orderId: string, orderStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus } : o))
    );
    pushToast('Order status updated', `Marked as ${orderStatus}`);
  };

  const upsertPincodeRule = (rule: PincodeRule) => {
    setPincodeRules((prev) => {
      const exists = prev.some((r) => r.id === rule.id);
      return exists ? prev.map((r) => (r.id === rule.id ? rule : r)) : [rule, ...prev];
    });
    pushToast('Pincode rule saved', `${rule.pincode} (${rule.city})`);
  };

  const deletePincodeRule = (id: string) => {
    setPincodeRules((prev) => prev.filter((r) => r.id !== id));
    pushToast('Pincode rule removed', undefined, 'info');
  };

  const upsertCoupon = (coupon: Coupon) => {
    setCoupons((prev) => {
      const exists = prev.some((c) => c.id === coupon.id);
      return exists ? prev.map((c) => (c.id === coupon.id ? coupon : c)) : [coupon, ...prev];
    });
    pushToast('Coupon saved', coupon.code);
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    pushToast('Coupon deleted', undefined, 'info');
  };

  const upsertBanner = (banner: Banner) => {
    setBanners((prev) => {
      const exists = prev.some((b) => b.id === banner.id);
      return exists ? prev.map((b) => (b.id === banner.id ? banner : b)) : [banner, ...prev];
    });
    pushToast('Banner updated', banner.title);
  };

  const deleteBanner = (id: string) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    pushToast('Banner removed', undefined, 'info');
  };

  const updateSettings = (nextSettings: StoreSettings) => {
    setSettings(nextSettings);
    pushToast('Store settings saved');
  };

  return (
    <StoreContext.Provider
      value={{
        isHydrated,
        products,
        categories,
        cart,
        wishlist,
        user,
        orders,
        customers,
        pincodeRules,
        coupons,
        banners,
        settings,
        toasts,
        searchQuery,
        setSearchQuery,
        pushToast,
        dismissToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        cartCount,
        cartSubtotal,
        loginMock,
        registerMock,
        logoutMock,
        updateProfile,
        addAddress,
        deleteAddress,
        placeOrder,
        upsertProduct,
        deleteProduct,
        updateVariantStock,
        upsertCategory,
        deleteCategory,
        updateOrderStatus,
        upsertPincodeRule,
        deletePincodeRule,
        upsertCoupon,
        deleteCoupon,
        upsertBanner,
        deleteBanner,
        updateSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
