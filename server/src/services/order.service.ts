// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/services/order.service.ts
import type { OrderStatus, Prisma } from "@prisma/client";

import { AppError } from "@/lib/app-error";
import { prisma } from "@/lib/prisma";

export interface CheckoutOrderResult {
  id: string;
  userId: string;
  totalCents: number;
  status: OrderStatus;
  shippingAddress: string;
}

export const checkoutOrder = async (
  userId: string,
  shippingAddress: string,
): Promise<CheckoutOrderResult> => {
  const cartItems = await prisma.cartItem.findMany({
    where: { userId },
    select: {
      productId: true,
      quantity: true,
      product: { select: { priceCents: true, inventory: true } },
    },
  });

  if (cartItems.length === 0) {
    throw new AppError("Cart is empty", 400, "CART_EMPTY");
  }

  for (const cartItem of cartItems) {
    if (cartItem.quantity > cartItem.product.inventory) {
      throw new AppError(
        "Insufficient inventory for one or more items",
        400,
        "INSUFFICIENT_INVENTORY",
      );
    }
  }

  const totalCents = cartItems.reduce(
    (sum: number, item) => sum + item.quantity * item.product.priceCents,
    0,
  );

  const order = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
    const createdOrder = await tx.order.create({
      data: {
        userId,
        totalCents,
        shippingAddress,
        items: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.product.priceCents,
          })),
        },
      },
      select: {
        id: true,
        userId: true,
        totalCents: true,
        status: true,
        shippingAddress: true,
      },
    });

    await Promise.all(
      cartItems.map((item) =>
        tx.product.update({
          where: { id: item.productId },
          data: { inventory: { decrement: item.quantity } },
          select: { id: true },
        }),
      ),
    );

    await tx.cartItem.deleteMany({ where: { userId } });

    return createdOrder;
  });

  return order;
};
