// /Users/kianhongchee/Projects/currency-conversation-fe/app/(shop)/cart/page.tsx
import type { ReactNode } from "react";
import { cookies } from "next/headers";

import { CartView } from "@/components/shop/cart-view";
import { fetchCartServer } from "@/services/server-api";

const CartPage = async (): Promise<ReactNode> => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();
  const cart = await fetchCartServer(cookieHeader);
  return (
    <main className="space-y-6 py-6">
      <header>
        <h1 className="text-3xl font-semibold">Your Cart</h1>
      </header>
      <CartView cart={cart} />
    </main>
  );
};

export default CartPage;
