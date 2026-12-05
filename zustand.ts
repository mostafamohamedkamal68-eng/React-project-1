import { create } from 'zustand';

export interface CartProduct {
  id: string | number;
  name: string;
  price: number;
  [key: string]: unknown;
}

export interface CartItem extends CartProduct {
  quantity: number;
}

interface ZustandState {
  cartItems: CartItem[];
  cartOpen: boolean;
  favorites: Array<string | number>;
  favoritesOnly: boolean;
  searchQuery: string;
  addToCart: (product: CartProduct) => void;
  removeFromCart: (productId: CartItem['id']) => void;
  toggleCart: () => void;
  resetCart: () => void;
  toggleFavorite: (productId: CartItem['id']) => void;
  toggleFavoritesOnly: () => void;
  setSearchQuery: (query: string) => void;
}

export const useZustand = create<ZustandState>()((set) => ({
  cartItems: [],
  cartOpen: false,
  favorites: [],
  favoritesOnly: false,
  searchQuery: '',

  addToCart: (product) => set((state) => {
    const existing = state.cartItems.find((item) => item.id === product.id);

    return {
      cartItems: existing
        ? state.cartItems.map((item) => item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
        : [...state.cartItems, { ...product, quantity: 1 }],
      cartOpen: true,
    };
  }),

  removeFromCart: (productId) => set((state) => ({
    cartItems: state.cartItems.flatMap((item) => {
      if (item.id !== productId) return [item];
      return item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : [];
    }),
  })),

  toggleCart: () => set((state) => ({ cartOpen: !state.cartOpen })),
  resetCart: () => set({ cartItems: [], cartOpen: false }),
  toggleFavorite: (productId) => set((state) => ({
    favorites: state.favorites.includes(productId)
      ? state.favorites.filter((id) => id !== productId)
      : [...state.favorites, productId],
  })),
  toggleFavoritesOnly: () => set((state) => ({ favoritesOnly: !state.favoritesOnly })),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
}));

export const selectCartCount = (state: ZustandState) =>
  state.cartItems.reduce((count, item) => count + item.quantity, 0);

export const selectCartTotal = (state: ZustandState) =>
  state.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);