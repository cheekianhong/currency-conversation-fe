// /Users/kianhongchee/Projects/currency-conversation-fe/server/src/services/product.service.ts
import type { Product } from "@prisma/client";

import { prisma } from "@/lib/prisma";

export interface ProductListResult {
  items: Array<
    Pick<Product, "id" | "slug" | "name" | "description" | "priceCents" | "inventory" | "imageUrl">
  >;
  page: number;
  pageSize: number;
  total: number;
}

export const listProducts = async (
  page: number,
  pageSize: number,
  q?: string,
): Promise<ProductListResult> => {
  const where = q
    ? {
        OR: [
          { name: { contains: q, mode: "insensitive" as const } },
          { description: { contains: q, mode: "insensitive" as const } },
        ],
      }
    : undefined;

  const whereClause = where ?? {};

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where: whereClause,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        priceCents: true,
        inventory: true,
        imageUrl: true,
      },
    }),
    prisma.product.count({ where: whereClause }),
  ]);

  return {
    items,
    page,
    pageSize,
    total,
  };
};
