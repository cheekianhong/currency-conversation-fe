// /Users/kianhongchee/Projects/currency-conversation-fe/services/server-api.ts
import { env } from "@/lib/env";
import type { CartSummary } from "@/types/cart";
import type { PaginatedProducts } from "@/types/product";

interface ApiEnvelope<TData> {
  data: TData | null;
  error: { code: string; message: string } | null;
  status: number;
}

export const fetchProductsServer = async (): Promise<PaginatedProducts> => {
  try {
    const response = await fetch(`${env.INTERNAL_API_URL}/api/v1/products?page=1&pageSize=12`, {
      next: { revalidate: 60 },
    });
    if (!response.ok) {
      return { items: [], page: 1, pageSize: 12, total: 0 };
    }
    const payload = (await response.json()) as ApiEnvelope<PaginatedProducts>;
    if (payload.error || !payload.data) {
      return { items: [], page: 1, pageSize: 12, total: 0 };
    }
    return payload.data;
  } catch {
    return { items: [], page: 1, pageSize: 12, total: 0 };
  }
};

export const fetchCartServer = async (cookieHeader: string): Promise<CartSummary | null> => {
  const response = await fetch(`${env.INTERNAL_API_URL}/api/v1/cart`, {
    headers: {
      cookie: cookieHeader,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const payload = (await response.json()) as ApiEnvelope<CartSummary>;
  if (payload.error || !payload.data) {
    return null;
  }
  return payload.data;
};
