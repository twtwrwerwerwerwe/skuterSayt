import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product, User } from '../types';

// ─── Cart Store ───────────────────────────────────────────────────────────────
interface CartStore {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  toggleSelect: (productId: string) => void;
  selectAll: (val: boolean) => void;
  clearSelected: () => void;
  clearAll: () => void;
  selectedItems: () => CartItem[];
  totalPrice: () => number;
  totalCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, qty = 1) => {
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + qty }
                  : i
              ),
            };
          }
          return { items: [...state.items, { product, quantity: qty, selected: true }] };
        });
      },

      removeItem: (productId) =>
        set((state) => ({ items: state.items.filter((i) => i.product.id !== productId) })),

      updateQty: (productId, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, quantity: Math.max(1, qty) } : i
          ),
        })),

      toggleSelect: (productId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, selected: !i.selected } : i
          ),
        })),

      selectAll: (val) =>
        set((state) => ({ items: state.items.map((i) => ({ ...i, selected: val })) })),

      clearSelected: () =>
        set((state) => ({ items: state.items.filter((i) => !i.selected) })),

      clearAll: () => set({ items: [] }),

      selectedItems: () => get().items.filter((i) => i.selected),

      totalPrice: () =>
        get()
          .items.filter((i) => i.selected)
          .reduce((sum, i) => {
            const price =
              i.product.isPromotion && i.product.promoPrice
                ? i.product.promoPrice
                : i.product.price;
            return sum + price * i.quantity;
          }, 0),

      totalCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    { name: 'moto-uz-cart' }
  )
);

// ─── Favorites Store ──────────────────────────────────────────────────────────
interface FavStore {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

export const useFavStore = create<FavStore>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id) ? state.ids.filter((i) => i !== id) : [...state.ids, id],
        })),
      has: (id) => get().ids.includes(id),
    }),
    { name: 'moto-uz-favorites' }
  )
);

// ─── Auth Store ───────────────────────────────────────────────────────────────
interface AuthStore {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  isAdmin: () => boolean;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      setAuth: (user, token) => {
        localStorage.setItem('token', token);
        set({ user, token });
      },
      logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null });
      },
      isAdmin: () => {
        const { user } = get();
        return !!user && ['ADMIN', 'SUPER_ADMIN'].includes(user.role);
      },
    }),
    { name: 'moto-uz-auth' }
  )
);

// ─── Theme Store ──────────────────────────────────────────────────────────────
interface ThemeStore {
  dark: boolean;
  toggle: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      dark: false,
      toggle: () =>
        set((state) => {
          const next = !state.dark;
          document.documentElement.classList.toggle('dark', next);
          return { dark: next };
        }),
    }),
    { name: 'moto-uz-theme' }
  )
);
