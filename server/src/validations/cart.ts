// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/validations/cart.ts
import { z } from "zod";

export const addToCartSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive().max(20),
});
