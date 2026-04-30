// /Users/kianhongchee/Projects/currency-conversation-fe/app/(shop)/checkout/page.tsx
import type { ReactNode } from "react";

import { CheckoutForm } from "@/components/shop/checkout-form";

const CheckoutPage = (): ReactNode => {
  return (
    <main className="space-y-6 py-6">
      <header>
        <h1 className="text-3xl font-semibold">Checkout</h1>
      </header>
      <CheckoutForm />
    </main>
  );
};

export default CheckoutPage;
