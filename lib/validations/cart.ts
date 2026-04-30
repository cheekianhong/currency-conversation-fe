// /Users/kianhongchee/Projects/currency-conversation-fe/lib/validations/cart.ts
import { z } from "zod";

export const addToCartSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive().max(20),
});

export const removeFromCartSchema = z.object({
  cartItemId: z.string().uuid(),
});

export type AddToCartSchema = z.infer<typeof addToCartSchema>;
export type RemoveFromCartSchema = z.infer<typeof removeFromCartSchema>;
