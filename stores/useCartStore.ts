// /Users/kianhongchee/Projects/currency-conversation-fe/stores/useCartStore.ts
"use client";

import { produce } from "immer";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartState {
  itemCount: number;
  setItemCount: (count: number) => void;
  incrementItemCount: (value: number) => void;
  reset: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      itemCount: 0,
      setItemCount: (count) =>
        set((state) =>
          produce(state, (draft) => {
            draft.itemCount = count;
          }),
        ),
      incrementItemCount: (value) =>
        set((state) =>
          produce(state, (draft) => {
            draft.itemCount += value;
          }),
        ),
      reset: () =>
        set((state) =>
          produce(state, (draft) => {
            draft.itemCount = 0;
          }),
        ),
    }),
    {
      name: "cart-store",
      partialize: (state) => ({ itemCount: state.itemCount }),
    },
  ),
);
