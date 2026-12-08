"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { PaymentMethod, ShippingMethod } from "./store-config";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface CartItem {
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  note: string;
}

export type OrderStatus =
  | "awaiting_payment"
  | "payment_reported"
  | "confirmed"
  | "cancelled";

export interface Order {
  code: string;
  createdAt: string;
  items: CartItem[];
  customer: CustomerInfo;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
}

export interface Review {
  id: string;
  slug: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface PersistedState {
  cart: CartItem[];
  orders: Order[];
  wishlist: string[];
  reviews: Review[];
  profile: CustomerInfo | null;
  recentlyViewed: string[];
}

const EMPTY_STATE: PersistedState = {
  cart: [],
  orders: [],
  wishlist: [],
  reviews: [],
  profile: null,
  recentlyViewed: [],
};

const STORAGE_KEY = "livora-shop-v1";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  awaiting_payment: "Chờ chuyển khoản",
  payment_reported: "Đã báo chuyển khoản, chờ xác nhận",
  confirmed: "Đã xác nhận, đang chuẩn bị hàng",
  cancelled: "Đã hủy",
};

/* ------------------------------------------------------------------ */
/* Context                                                             */
/* ------------------------------------------------------------------ */

interface ShopContextValue extends PersistedState {
  ready: boolean;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  placeOrder: (
    order: Omit<Order, "code" | "createdAt" | "status">
  ) => Order;
  updateOrderStatus: (code: string, status: OrderStatus) => void;
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  addReview: (review: Omit<Review, "id" | "createdAt">) => void;
  saveProfile: (profile: CustomerInfo) => void;
  trackView: (slug: string) => void;
  lastAdded: { name: string; at: number } | null;
}

const ShopContext = createContext<ShopContextValue | null>(null);

function generateOrderCode(): string {
  const now = new Date();
  const datePart = `${String(now.getFullYear()).slice(2)}${String(
    now.getMonth() + 1
  ).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const random = Math.floor(1000 + Math.random() * 9000);
  return `LV${datePart}${random}`;
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(EMPTY_STATE);
  const [ready, setReady] = useState(false);
  const [lastAdded, setLastAdded] = useState<{ name: string; at: number } | null>(null);

  // Load once on the client.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState({ ...EMPTY_STATE, ...parsed });
      }
    } catch {
      // Ignore corrupted storage and start fresh.
    }
    setReady(true);
  }, []);

  // Persist after hydration.
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or disabled: the session still works in memory.
    }
  }, [state, ready]);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      setState((s) => {
        const existing = s.cart.find((c) => c.slug === item.slug);
        const cart = existing
          ? s.cart.map((c) =>
              c.slug === item.slug
                ? { ...c, quantity: Math.min(99, c.quantity + quantity) }
                : c
            )
          : [...s.cart, { ...item, quantity }];
        return { ...s, cart };
      });
      setLastAdded({ name: item.name, at: Date.now() });
    },
    []
  );

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setState((s) => ({
      ...s,
      cart:
        quantity <= 0
          ? s.cart.filter((c) => c.slug !== slug)
          : s.cart.map((c) =>
              c.slug === slug ? { ...c, quantity: Math.min(99, quantity) } : c
            ),
    }));
  }, []);

  const removeFromCart = useCallback((slug: string) => {
    setState((s) => ({ ...s, cart: s.cart.filter((c) => c.slug !== slug) }));
  }, []);

  const clearCart = useCallback(() => {
    setState((s) => ({ ...s, cart: [] }));
  }, []);

  const placeOrder = useCallback(
    (input: Omit<Order, "code" | "createdAt" | "status">): Order => {
      const order: Order = {
        ...input,
        code: generateOrderCode(),
        createdAt: new Date().toISOString(),
        status: input.paymentMethod === "bank" ? "awaiting_payment" : "confirmed",
      };
      setState((s) => ({
        ...s,
        orders: [order, ...s.orders],
        cart: [],
        profile: input.customer,
      }));
      return order;
    },
    []
  );

  const updateOrderStatus = useCallback((code: string, status: OrderStatus) => {
    setState((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.code === code ? { ...o, status } : o)),
    }));
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    setState((s) => ({
      ...s,
      wishlist: s.wishlist.includes(slug)
        ? s.wishlist.filter((w) => w !== slug)
        : [slug, ...s.wishlist],
    }));
  }, []);

  const isWishlisted = useCallback(
    (slug: string) => state.wishlist.includes(slug),
    [state.wishlist]
  );

  const addReview = useCallback((review: Omit<Review, "id" | "createdAt">) => {
    setState((s) => ({
      ...s,
      reviews: [
        {
          ...review,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          createdAt: new Date().toISOString(),
        },
        ...s.reviews,
      ],
    }));
  }, []);

  const saveProfile = useCallback((profile: CustomerInfo) => {
    setState((s) => ({ ...s, profile }));
  }, []);

  const trackView = useCallback((slug: string) => {
    setState((s) => {
      if (s.recentlyViewed[0] === slug) return s;
      return {
        ...s,
        recentlyViewed: [slug, ...s.recentlyViewed.filter((r) => r !== slug)].slice(0, 8),
      };
    });
  }, []);

  const value = useMemo<ShopContextValue>(
    () => ({
      ...state,
      ready,
      cartCount: state.cart.reduce((sum, c) => sum + c.quantity, 0),
      cartSubtotal: state.cart.reduce((sum, c) => sum + c.price * c.quantity, 0),
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      updateOrderStatus,
      toggleWishlist,
      isWishlisted,
      addReview,
      saveProfile,
      trackView,
      lastAdded,
    }),
    [
      state,
      ready,
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
      placeOrder,
      updateOrderStatus,
      toggleWishlist,
      isWishlisted,
      addReview,
      saveProfile,
      trackView,
      lastAdded,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}
