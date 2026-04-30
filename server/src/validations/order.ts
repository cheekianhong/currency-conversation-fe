// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/validations/order.ts
import { z } from "zod";

export const checkoutSchema = z.object({
  shippingAddress: z.string().trim().min(10).max(300),
});
