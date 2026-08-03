import { create } from 'zustand';

interface WishlistStore {
  items: string[];
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  hasItem: (id: string) => boolean;
  toggleItem: (id: string) => void;
}

export const useWishlist = create<WishlistStore>((set, get) => ({
  items: [],
  addItem: (id) => set((state) => ({ items: [...state.items, id] })),
  removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i !== id) })),
  hasItem: (id) => get().items.includes(id),
  toggleItem: (id) => {
    if (get().items.includes(id)) {
      set((state) => ({ items: state.items.filter((i) => i !== id) }));
    } else {
      set((state) => ({ items: [...state.items, id] }));
    }
  },
}));