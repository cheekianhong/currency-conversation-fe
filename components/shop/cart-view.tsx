// /Users/kianhongchee/Projects/currency-conversation-fe/components/shop/cart-view.tsx
import type { CartSummary } from "@/types/cart";

interface CartViewProps {
  cart: CartSummary | null;
}

export const CartView = ({ cart }: CartViewProps): JSX.Element => {
  if (!cart) {
    return <p className="text-slate-600">Your cart is empty.</p>;
  }

  return (
    <section className="space-y-3">
      {cart.items.map((item) => (
        <article className="rounded-lg border bg-white p-4" key={item.id}>
          <h3 className="font-semibold">{item.product.name}</h3>
          <p className="text-sm text-slate-600">Qty: {item.quantity}</p>
        </article>
      ))}
      <p className="pt-4 text-lg font-semibold">Subtotal: ${(cart.subtotalCents / 100).toFixed(2)}</p>
    </section>
  );
};
