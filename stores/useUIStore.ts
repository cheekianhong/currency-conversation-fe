// /Users/kianhongchee/Projects/currency-conversation-fe/stores/useUIStore.ts
"use client";

import { produce } from "immer";
import { create } from "zustand";

interface UIState {
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  cartDrawerOpen: false,
  setCartDrawerOpen: (open) =>
    set((state) =>
      produce(state, (draft) => {
        draft.cartDrawerOpen = open;
      }),
    ),
}));
