// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/routes/order.route.ts
import { Router } from "express";

import { checkoutController } from "@/controllers/order.controller";
import { asyncHandler } from "@/lib/async-handler";
import { requireAuth } from "@/middlewares/auth";
import { validateBody } from "@/middlewares/validate";
import { checkoutSchema } from "@/validations/order";

export const orderRouter = Router();

orderRouter.post("/orders/checkout", requireAuth, validateBody(checkoutSchema), asyncHandler(checkoutController));
