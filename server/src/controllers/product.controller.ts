// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/controllers/product.controller.ts
import type { Request, Response } from "express";
import { z } from "zod";

import { AppError } from "@/lib/app-error";
import { ok } from "@/lib/result";
import { listProducts } from "@/services/product.service";

const productListQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(50).default(12),
  q: z.string().trim().max(120).optional(),
});

export const listProductsController = async (request: Request, response: Response): Promise<Response> => {
  const parsed = productListQuerySchema.safeParse(request.query);
  if (!parsed.success) {
    throw new AppError("Invalid query parameters", 400, "VALIDATION_ERROR");
  }
  const result = await listProducts(parsed.data.page, parsed.data.pageSize, parsed.data.q);
  return response.status(200).json(ok(result, 200));
};
