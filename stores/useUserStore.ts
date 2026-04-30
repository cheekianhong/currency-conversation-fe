// /Users/kianhongchee/Projects/currency-conversation-fe/stores/useUserStore.ts
"use client";

import { produce } from "immer";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
  userId: string;
  email: string;
  role: "USER" | "ADMIN";
  setUser: (user: { userId: string; email: string; role: "USER" | "ADMIN" }) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userId: "",
      email: "",
      role: "USER",
      setUser: ({ userId, email, role }) =>
        set((state) =>
          produce(state, (draft) => {
            draft.userId = userId;
            draft.email = email;
            draft.role = role;
          }),
        ),
      clearUser: () =>
        set((state) =>
          produce(state, (draft) => {
            draft.userId = "";
            draft.email = "";
            draft.role = "USER";
          }),
        ),
    }),
    {
      name: "user-store",
      partialize: (state) => ({ userId: state.userId, email: state.email, role: state.role }),
    },
  ),
);
