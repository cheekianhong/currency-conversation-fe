// /Users/kianhongchee/Projects/currency-conversation-fe/types/cart.ts
import type { Product } from "@/types/product";

export interface CartItem {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  product: Product;
}

export interface CartSummary {
  items: CartItem[];
  subtotalCents: number;
}
