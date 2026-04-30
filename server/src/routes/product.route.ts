// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/routes/product.route.ts
import { Router } from "express";

import { listProductsController } from "@/controllers/product.controller";
import { asyncHandler } from "@/lib/async-handler";

export const productRouter = Router();

productRouter.get("/products", asyncHandler(listProductsController));
