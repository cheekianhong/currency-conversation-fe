// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/services/cart.service.ts
import { AppError } from "@/lib/app-error";
import { prisma } from "@/lib/prisma";

export interface CartSummary {
  items: Array<{
    id: string;
    userId: string;
    productId: string;
    quantity: number;
    product: {
      id: string;
      name: string;
      slug: string;
      description: string;
      priceCents: number;
      inventory: number;
      imageUrl: string;
    };
  }>;
  subtotalCents: number;
}

export const getCartByUserId = async (userId: string): Promise<CartSummary> => {
  const items = await prisma.cartItem.findMany({
    where: { userId },
    select: {
      id: true,
      userId: true,
      productId: true,
      quantity: true,
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          description: true,
          priceCents: true,
          inventory: true,
          imageUrl: true,
        },
      },
    },
  });

  const subtotalCents = items.reduce(
    (sum: number, item) => sum + item.quantity * item.product.priceCents,
    0,
  );
  return { items, subtotalCents };
};

export const addItemToCart = async (
  userId: string,
  productId: string,
  quantity: number,
): Promise<CartSummary> => {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true, inventory: true },
  });
  if (!product) {
    throw new AppError("Product not found", 404, "PRODUCT_NOT_FOUND");
  }
  if (quantity > product.inventory) {
    throw new AppError("Insufficient inventory", 400, "INSUFFICIENT_INVENTORY");
  }

  await prisma.cartItem.upsert({
    where: { userId_productId: { userId, productId } },
    create: { userId, productId, quantity },
    update: { quantity: { increment: quantity } },
    select: { id: true },
  });

  return getCartByUserId(userId);
};
