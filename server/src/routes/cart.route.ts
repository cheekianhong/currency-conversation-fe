// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/routes/cart.route.ts
import { Router } from "express";

import { addToCartController, getCartController } from "@/controllers/cart.controller";
import { asyncHandler } from "@/lib/async-handler";
import { requireAuth } from "@/middlewares/auth";
import { validateBody } from "@/middlewares/validate";
import { addToCartSchema } from "@/validations/cart";

export const cartRouter = Router();

cartRouter.get("/cart", requireAuth, asyncHandler(getCartController));
cartRouter.post("/cart", requireAuth, validateBody(addToCartSchema), asyncHandler(addToCartController));
