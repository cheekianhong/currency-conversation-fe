// /Users/kianhongchee/Projects/currency-conversation-fe/lib/validations/product.ts
import { z } from "zod";

export const productListQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(50).default(12),
  q: z.string().trim().max(120).optional(),
});

export type ProductListQuerySchema = z.infer<typeof productListQuerySchema>;
