// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/controllers/order.controller.ts
import type { Response } from "express";

import { AppError } from "@/lib/app-error";
import { ok } from "@/lib/result";
import type { AuthenticatedRequest } from "@/middlewares/auth";
import { checkoutOrder } from "@/services/order.service";

export const checkoutController = async (
  request: AuthenticatedRequest,
  response: Response,
): Promise<Response> => {
  const userId = request.user?.sub;
  if (!userId) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED");
  }
  const payload = request.body as { shippingAddress: string };
  const order = await checkoutOrder(userId, payload.shippingAddress);
  return response.status(201).json(ok(order, 201));
};
