// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/controllers/cart.controller.ts
import type { Response } from "express";

import { AppError } from "@/lib/app-error";
import { ok } from "@/lib/result";
import type { AuthenticatedRequest } from "@/middlewares/auth";
import { addItemToCart, getCartByUserId } from "@/services/cart.service";

export const getCartController = async (
  request: AuthenticatedRequest,
  response: Response,
): Promise<Response> => {
  const userId = request.user?.sub;
  if (!userId) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED");
  }
  const cart = await getCartByUserId(userId);
  return response.status(200).json(ok(cart, 200));
};

export const addToCartController = async (
  request: AuthenticatedRequest,
  response: Response,
): Promise<Response> => {
  const userId = request.user?.sub;
  if (!userId) {
    throw new AppError("Authentication required", 401, "UNAUTHORIZED");
  }
  const payload = request.body as { productId: string; quantity: number };
  const cart = await addItemToCart(userId, payload.productId, payload.quantity);
  return response.status(200).json(ok(cart, 200));
};
